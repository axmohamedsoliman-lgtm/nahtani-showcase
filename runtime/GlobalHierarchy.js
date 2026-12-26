const GLOBAL_HIERARCHY_EVENT = 'global_hierarchy';

export function getGlobalHierarchyOperations(clipBundle, clipId, timeMs) {
  const clip = clipBundle?.clips?.find(item => item.id === clipId);
  if (!clip) return [];

  const latestByRole = new Map();
  for (const [index, event] of (clip.events || []).entries()) {
    if ((event.event_type || event.type) !== GLOBAL_HIERARCHY_EVENT || event.time_ms > timeMs) {
      continue;
    }
    let operation;
    try {
      operation = typeof event.payload === 'string'
        ? JSON.parse(event.payload)
        : event.payload;
    } catch (error) {
      throw new Error(`Invalid global hierarchy event at ${event.time_ms}ms: ${error.message}`);
    }
    if (!operation || typeof operation.role !== 'string' || !operation.role.trim() ||
        typeof operation.relative_to !== 'string' || !operation.relative_to.trim() ||
        operation.role === operation.relative_to || typeof operation.before !== 'boolean') {
      throw new Error(`Invalid global hierarchy event at ${event.time_ms}ms.`);
    }
    latestByRole.set(operation.role, {
      timeMs: event.time_ms,
      index,
      operation: {
        role: operation.role,
        relative_to: operation.relative_to,
        before: operation.before,
      },
    });
  }

  return [...latestByRole.values()]
    .sort((a, b) => a.timeMs - b.timeMs || a.index - b.index)
    .map(item => item.operation);
}

export function applyGlobalHierarchyOperations(baseOrder, operations) {
  const order = [...baseOrder];
  const knownRoles = new Set(order);
  for (const operation of operations) {
    const role = operation.role?.trim();
    const relativeTo = operation.relative_to?.trim();
    if (!knownRoles.has(role) || !knownRoles.has(relativeTo)) {
      throw new Error(
        `Global hierarchy requires roles "${operation.role}" and "${operation.relative_to}".`
      );
    }
    if (role === relativeTo) {
      throw new Error('A character role cannot be ordered relative to itself.');
    }
    const from = order.indexOf(role);
    order.splice(from, 1);
    const adjustedTarget = order.indexOf(relativeTo);
    order.splice(adjustedTarget + (operation.before ? 0 : 1), 0, role);
  }
  return order;
}

export class GlobalHierarchy {
  constructor(roles = []) {
    this._order = [];
    for (const role of roles) this.add(role);
  }

  add(role) {
    if (typeof role !== 'string' || !role.trim()) {
      throw new Error('A global hierarchy role must be a non-empty string.');
    }
    role = role.trim();
    if (this._order.includes(role)) throw new Error(`Role "${role}" is already registered.`);
    this._order.push(role);
  }

  remove(role) {
    const index = this._order.indexOf(role);
    if (index < 0) return false;
    this._order.splice(index, 1);
    return true;
  }

  moveRelative(role, relativeTo, before) {
    role = role?.trim();
    relativeTo = relativeTo?.trim();
    if (role === relativeTo || !this._order.includes(role) || !this._order.includes(relativeTo)) {
      throw new Error(`Cannot order role "${role}" relative to "${relativeTo}".`);
    }
    const from = this._order.indexOf(role);
    this._order.splice(from, 1);
    const target = this._order.indexOf(relativeTo);
    this._order.splice(target + (before ? 0 : 1), 0, role);
    return [...this._order];
  }

  getOrder() {
    return [...this._order];
  }

  setOrder(roles) {
    if (!Array.isArray(roles) || roles.length !== this._order.length ||
        new Set(roles).size !== this._order.length ||
        roles.some(role => !this._order.includes(role))) {
      throw new Error('Global order must contain every registered role exactly once.');
    }
    this._order = [...roles];
    return this.getOrder();
  }

  rename(oldRole, newRole) {
    oldRole = oldRole?.trim();
    newRole = newRole?.trim();
    if (!this._order.includes(oldRole) || !newRole) return false;
    if (oldRole !== newRole && this._order.includes(newRole)) {
      throw new Error(`Role "${newRole}" is already registered.`);
    }
    this._order[this._order.indexOf(oldRole)] = newRole;
    return true;
  }

  resolve(operations = []) {
    return applyGlobalHierarchyOperations(this._order, operations);
  }
}
