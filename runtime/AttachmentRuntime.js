import {
  applyGlobalHierarchyOperations,
  getGlobalHierarchyOperations,
  GlobalHierarchy,
} from './GlobalHierarchy.js';

const ATTACHMENT_EVENT = 'attachment';
const TRANSFORM_STRIDE = 7;

export function getActiveAttachments(clipBundle, clipId, timeMs) {
  const clip = clipBundle?.clips?.find(item => item.id === clipId);
  if (!clip) return [];

  const latestByChild = new Map();
  for (const [index, event] of (clip.events || []).entries()) {
    if ((event.event_type || event.type) !== ATTACHMENT_EVENT || event.time_ms > timeMs) continue;

    let payload;
    try {
      payload = typeof event.payload === 'string' ? JSON.parse(event.payload) : event.payload;
    } catch (error) {
      throw new Error(`Invalid attachment event at ${event.time_ms}ms: ${error.message}`);
    }
    if (!payload || !['attach', 'detach'].includes(payload.action) ||
        typeof payload.child_role !== 'string' || !payload.child_role.trim()) {
      throw new Error(`Invalid attachment event at ${event.time_ms}ms.`);
    }
    if (payload.action === 'attach' &&
        (typeof payload.source_role !== 'string' || !payload.source_role.trim() ||
         typeof payload.source_bone !== 'string' || !payload.source_bone.trim() ||
         !Number.isFinite(payload.offset_x) || !Number.isFinite(payload.offset_y) ||
         !Number.isFinite(payload.rotation_offset))) {
      throw new Error(`Invalid attachment event at ${event.time_ms}ms.`);
    }
    latestByChild.set(payload.child_role, { timeMs: event.time_ms, index, payload });
  }

  return [...latestByChild.values()]
    .sort((a, b) => a.timeMs - b.timeMs || a.index - b.index)
    .filter(item => item.payload.action === 'attach')
    .map(item => ({
      source_role: item.payload.source_role,
      source_bone: item.payload.source_bone,
      child_role: item.payload.child_role,
      offset_x: item.payload.offset_x,
      offset_y: item.payload.offset_y,
      rotation_offset: item.payload.rotation_offset,
    }));
}

export function orderAttachmentRoles(roles, attachments) {
  const roleSet = new Set(roles);
  const relationByChild = new Map();
  for (const attachment of attachments) {
    if (!roleSet.has(attachment.source_role) || !roleSet.has(attachment.child_role)) {
      throw new Error(
        `Attachment requires roles "${attachment.source_role}" and "${attachment.child_role}".`
      );
    }
    if (relationByChild.has(attachment.child_role)) {
      throw new Error(`Role "${attachment.child_role}" has multiple active attachments.`);
    }
    relationByChild.set(attachment.child_role, attachment);
  }

  const childrenBySource = new Map(roles.map(role => [role, []]));
  const inDegree = new Map(roles.map(role => [role, 0]));
  for (const attachment of attachments) {
    childrenBySource.get(attachment.source_role).push(attachment.child_role);
    inDegree.set(attachment.child_role, inDegree.get(attachment.child_role) + 1);
  }

  const ready = roles.filter(role => inDegree.get(role) === 0);
  const ordered = [];
  while (ready.length > 0) {
    const role = ready.shift();
    ordered.push(role);
    for (const childRole of childrenBySource.get(role)) {
      inDegree.set(childRole, inDegree.get(childRole) - 1);
      if (inDegree.get(childRole) === 0) ready.push(childRole);
    }
  }
  if (ordered.length !== roles.length) {
    throw new Error('Attachment relationships contain a role dependency cycle.');
  }
  return { orderedRoles: ordered, relationByChild };
}

export function findBoneTransform(engine, boneName) {
  if (boneName === 'root') {
    const transforms = engine?.get_all_transforms?.();
    if (!transforms) return null;
    for (let i = 0; i + TRANSFORM_STRIDE <= transforms.length; i += TRANSFORM_STRIDE) {
      if ((transforms[i] | 0) === 0) {
        return {
          id: 0,
          x: transforms[i + 3],
          y: transforms[i + 4],
          rotation: transforms[i + 5],
          isStatic: false,
        };
      }
    }
    return null;
  }

  const transforms = engine?.get_all_transforms?.();
  if (!transforms) return null;
  let match = null;
  for (let i = 0; i + TRANSFORM_STRIDE <= transforms.length; i += TRANSFORM_STRIDE) {
    const id = transforms[i] | 0;
    if (id === 0) continue;
    const label = engine.editor_get_bone_label?.(id)?.trim();
    const sourceId = engine.editor_get_bone_source_id?.(id)?.trim();
    if (label !== boneName && sourceId !== boneName) continue;
    if (match) {
      throw new Error(`Bone name "${boneName}" is ambiguous in role "${engine.anim_get_instance_slot?.()}".`);
    }
    const properties = engine.editor_get_bone_properties?.(id);
    let isStatic = false;
    if (properties && properties.length > 23) {
      const flags = new Uint32Array(
        properties.buffer,
        properties.byteOffset + 23 * Uint32Array.BYTES_PER_ELEMENT,
        1
      )[0];
      isStatic = (flags & (1 << 5)) !== 0;
    }
    match = {
      id,
      x: transforms[i + 3],
      y: transforms[i + 4],
      rotation: transforms[i + 5],
      isStatic,
    };
  }
  return match;
}

export function computeAttachedRootTransform(target, attachment) {
  const radians = target.rotation * Math.PI / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  return {
    x: target.x + cos * attachment.offset_x - sin * attachment.offset_y,
    y: target.y + sin * attachment.offset_x + cos * attachment.offset_y,
    rotation: target.rotation + attachment.rotation_offset,
  };
}

export class NahtaniPlayerGroup {
  /**
   * Coordinate players for one role-based clip. Call group.tick(deltaMs) from
   * the host game loop instead of ticking each player independently.
   */
  constructor(players, clipBundle) {
    this.players = new Map();
    this.clipBundle = clipBundle;
    this.globalHierarchy = new GlobalHierarchy();
    this._runtimeHierarchyOverrides = new Map();
    this._fixedRuntimeOrder = null;
    for (const player of players) this.addPlayer(player);
  }

  addPlayer(player) {
    const role = player?.getSlot?.();
    if (!role) throw new Error('Every grouped player must have an assigned animation role.');
    if (this.players.has(role)) throw new Error(`Animation role "${role}" is assigned more than once.`);
    this.players.set(role, player);
    this.globalHierarchy.add(role);
    this._fixedRuntimeOrder = null;
  }

  removePlayer(role) {
    const removed = this.players.delete(role);
    if (removed) {
      this.globalHierarchy.remove(role);
      this._runtimeHierarchyOverrides.delete(role);
      this._fixedRuntimeOrder = null;
    }
    return removed;
  }

  moveRoleBefore(role, relativeTo) {
    this._moveRuntimeRole(role, relativeTo, true);
    return this.getGlobalOrder();
  }

  moveRoleAfter(role, relativeTo) {
    this._moveRuntimeRole(role, relativeTo, false);
    return this.getGlobalOrder();
  }

  moveRoleBehind(role, relativeTo = null) {
    if (relativeTo == null) {
      const order = this.getGlobalOrder();
      const index = order.indexOf(role);
      if (index < 0) throw new Error(`Unknown global hierarchy role "${role}".`);
      relativeTo = order[index - 1];
      if (!relativeTo) return order;
    }
    return this.moveRoleBefore(role, relativeTo);
  }

  moveRoleInFront(role, relativeTo = null) {
    if (relativeTo == null) {
      const order = this.getGlobalOrder();
      const index = order.indexOf(role);
      if (index < 0) throw new Error(`Unknown global hierarchy role "${role}".`);
      relativeTo = order[index + 1];
      if (!relativeTo) return order;
    }
    return this.moveRoleAfter(role, relativeTo);
  }

  setGlobalOrder(roles) {
    this._fixedRuntimeOrder = this.globalHierarchy.setOrder(roles);
    this._runtimeHierarchyOverrides.clear();
    return [...this._fixedRuntimeOrder];
  }

  clearRuntimeHierarchyOverrides() {
    this._runtimeHierarchyOverrides.clear();
    this._fixedRuntimeOrder = null;
  }

  _moveRuntimeRole(role, relativeTo, before) {
    const currentOrder = this.getGlobalOrder();
    this.globalHierarchy.setOrder(currentOrder);
    this.globalHierarchy.moveRelative(role, relativeTo, before);
    this._fixedRuntimeOrder = null;
    this._runtimeHierarchyOverrides.set(role, { role, relative_to: relativeTo, before });
  }

  getGlobalOrder(timeMs = null) {
    if (this._fixedRuntimeOrder) return [...this._fixedRuntimeOrder];
    const firstEngine = this.players.values().next().value?.getRawEngine?.();
    const at = timeMs ?? firstEngine?.anim_get_time?.() ?? 0;
    const operations = getGlobalHierarchyOperations(
      this.clipBundle,
      this.clipBundle?.activeClipId,
      at
    );
    const animatedOrder = this.globalHierarchy.resolve(operations);
    return applyGlobalHierarchyOperations(
      animatedOrder,
      [...this._runtimeHierarchyOverrides.values()]
    );
  }

  render() {
    const order = this.getGlobalOrder();
    for (const [index, role] of order.entries()) {
      const player = this.players.get(role);
      if (index === 0) player.renderFrame();
      else player.renderFrameNoClear();
    }
    return order;
  }

  setClipBundle(clipBundle) {
    this.clipBundle = clipBundle;
  }

  play(clipId = this.clipBundle?.activeClipId, loop = true) {
    if (!clipId) throw new Error('The grouped animation bundle has no active clip.');
    for (const player of this.players.values()) player.play(clipId, loop);
    this.sync();
  }

  pause() {
    for (const player of this.players.values()) player.pause();
  }

  seek(timeMs) {
    for (const player of this.players.values()) {
      player.getRawEngine()?.anim_seek?.(Math.round(timeMs));
    }
    this.sync(timeMs);
  }

  sync(timeMs = null) {
    const engines = new Map(
      [...this.players].map(([role, player]) => [role, player.getRawEngine()])
    );
    const firstEngine = engines.values().next().value;
    const currentTime = timeMs ?? firstEngine?.anim_get_time?.() ?? 0;
    for (const [role, engine] of engines) {
      const roleTime = engine?.anim_get_time?.() ?? currentTime;
      if (roleTime !== currentTime) {
        throw new Error(`Animation timeline for role "${role}" is out of sync.`);
      }
    }
    const clipId = this.clipBundle?.activeClipId;
    const attachments = getActiveAttachments(this.clipBundle, clipId, currentTime);
    const { orderedRoles, relationByChild } = orderAttachmentRoles(
      [...engines.keys()],
      attachments
    );

    for (const childRole of orderedRoles) {
      const attachment = relationByChild.get(childRole);
      if (!attachment) continue;
      const target = findBoneTransform(
        engines.get(attachment.source_role),
        attachment.source_bone
      );
      if (!target) {
        throw new Error(
          `Attachment target "${attachment.source_bone}" was not found in role "${attachment.source_role}".`
        );
      }
      if (target.isStatic) {
        throw new Error(`Attachment target "${attachment.source_bone}" is static.`);
      }
      const root = computeAttachedRootTransform(target, attachment);
      const childEngine = engines.get(childRole);
      if (typeof childEngine?.set_root_transform !== 'function') {
        throw new Error('This runtime does not support attached root transforms.');
      }
      childEngine.set_root_transform(root.x, root.y, root.rotation);
    }
  }

  tick(deltaMs) {
    const dtSeconds = Math.min(50, Math.max(1, deltaMs)) / 1000;
    for (const player of this.players.values()) {
      player.getRawEngine()?.anim_tick?.(dtSeconds);
    }

    const engines = new Map(
      [...this.players].map(([role, player]) => [role, player.getRawEngine()])
    );
    const firstEngine = engines.values().next().value;
    const currentTime = firstEngine?.anim_get_time?.() ?? 0;
    for (const [role, engine] of engines) {
      if ((engine?.anim_get_time?.() ?? currentTime) !== currentTime) {
        throw new Error(`Animation timeline for role "${role}" is out of sync.`);
      }
    }
    const attachments = getActiveAttachments(
      this.clipBundle,
      this.clipBundle?.activeClipId,
      currentTime
    );
    const { orderedRoles, relationByChild } = orderAttachmentRoles(
      [...engines.keys()],
      attachments
    );

    for (const role of orderedRoles) {
      const attachment = relationByChild.get(role);
      if (attachment) {
        const target = findBoneTransform(
          engines.get(attachment.source_role),
          attachment.source_bone
        );
        if (!target) {
          throw new Error(
            `Attachment target "${attachment.source_bone}" was not found in role "${attachment.source_role}".`
          );
        }
        if (target.isStatic) {
          throw new Error(`Attachment target "${attachment.source_bone}" is static.`);
        }
        const root = computeAttachedRootTransform(target, attachment);
        const childEngine = engines.get(role);
        if (typeof childEngine?.set_root_transform !== 'function') {
          throw new Error('This runtime does not support attached root transforms.');
        }
        childEngine.set_root_transform(root.x, root.y, root.rotation);
      }
      const player = this.players.get(role);
      if (typeof player?.tickPhysics === 'function') player.tickPhysics(deltaMs);
      else engines.get(role)?.tick?.(deltaMs);
    }
  }
}
