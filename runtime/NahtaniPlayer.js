/**
 * NahtaniPlayer.js — The Public JavaScript Runtime for Nahtani
 *
 * Distribution bundle: 3 clean files
 *   - NahtaniPlayer.js          ← this file (WebGL canvas, .naht loading, camera, game loop)
 *   - nahtani_runtime.js        ← WASM JS glue (wasm-pack output)
 *   - nahtani_runtime_bg.wasm   ← WASM binary
 *
 * Usage (ES module):
 *   import { NahtaniPlayer } from './NahtaniPlayer.js';
 *   const player = await NahtaniPlayer.create(canvasEl);
 *   await player.loadBundle('./character.naht');
 *   player.renderFrame();
 */

import initWasm, { NahtaniEngine } from './nahtani_runtime.js';
export { NahtaniPlayerGroup } from './AttachmentRuntime.js';
export { GlobalHierarchy } from './GlobalHierarchy.js';

let _wasmPromise = null;
export async function ensureWasmLoaded() {
  if (!_wasmPromise) _wasmPromise = initWasm();
  return _wasmPromise;
}

/**
 * Backward-compatibility helper — kept so existing editor code using
 * AssetLoader.fromObject() does not break during the migration period.
 */
export class AssetLoader {
  static async load(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`[NahtaniPlayer] Failed to load asset: ${url} (${res.status})`);
    const buffer = await res.arrayBuffer();
    return new Uint8Array(buffer);
  }

  static fromObject(bundle) {
    return bundle;
  }
}

export class NahtaniPlayer {
  /**
   * Initialize a new NahtaniPlayer on a given canvas element.
   * @param {HTMLCanvasElement} canvas
   * @returns {Promise<NahtaniPlayer>}
   */
  static async create(canvas) {
    await ensureWasmLoaded();
    const engine = new NahtaniEngine(canvas);
    return new NahtaniPlayer(engine);
  }

  /**
   * @private
   * @param {NahtaniEngine} engine
   */
  constructor(engine) {
    this._engine = engine;
    if (this._engine?.set_runtime_mode) {
      this._engine.set_runtime_mode(true);
    } else if (this._engine?.editor_set_test_mode) {
      this._engine.editor_set_test_mode(true);
    }
    this.nodes = new Map();
    this._position = { x: 0, y: 0 };
    this._velocity = { vx: 0, vy: 0 };
    this._activeAnimation = null;
    this._animationLoop = true;
    this._isPlaying = false;
    this._currentSkin = 'default';
    this._labelListeners = new Map();
    this._rangeListeners = [];
  }

  // ── Bundle Loading ──────────────────────────────────────────────────────────

  /**
   * Fetch and load a .naht or .nahtanim binary bundle from a URL string,
   * Uint8Array, or ArrayBuffer.
   * @param {string|Uint8Array|ArrayBuffer} urlOrBuffer
   * @returns {Promise<boolean>} True if loaded successfully
   */
  async loadBundle(urlOrBuffer) {
    let bytes;
    if (typeof urlOrBuffer === 'string') {
      const res = await fetch(urlOrBuffer);
      if (!res.ok) throw new Error(`[NahtaniPlayer] Failed to load bundle: ${urlOrBuffer} (${res.status})`);
      const buffer = await res.arrayBuffer();
      bytes = new Uint8Array(buffer);
    } else if (urlOrBuffer instanceof Uint8Array) {
      bytes = urlOrBuffer;
    } else if (urlOrBuffer instanceof ArrayBuffer) {
      bytes = new Uint8Array(urlOrBuffer);
    } else {
      throw new TypeError('[NahtaniPlayer] loadBundle expects a URL string, Uint8Array, or ArrayBuffer');
    }
    if (typeof urlOrBuffer === 'string' && urlOrBuffer.endsWith('.nahta')) {
      return this.loadAnimations(bytes);
    }
    return this.loadBinary(bytes);
  }

  /**
   * Load a character from a raw .naht Uint8Array.
   * @param {Uint8Array} binaryData
   * @returns {boolean} True if loaded successfully
   */
  loadBinary(binaryData) {
    const success = this._engine.load_character(binaryData);
    if (success) {
      this.nodes.clear();
    }
    return success;
  }

  // ── Animation & Motion Lab API ─────────────────────────────────────────────

  /**
   * Load animation clips from a .nahta binary file or byte buffer.
   * @param {string|Uint8Array|ArrayBuffer} urlOrBuffer
   * @returns {Promise<boolean>}
   */
  async loadAnimations(urlOrBuffer) {
    let bytes;
    if (typeof urlOrBuffer === 'string') {
      const res = await fetch(urlOrBuffer);
      if (!res.ok) throw new Error(`[NahtaniPlayer] Failed to load animations: ${urlOrBuffer}`);
      bytes = new Uint8Array(await res.arrayBuffer());
    } else if (urlOrBuffer instanceof Uint8Array) {
      bytes = urlOrBuffer;
    } else if (urlOrBuffer instanceof ArrayBuffer) {
      bytes = new Uint8Array(urlOrBuffer);
    }
    return this._engine.anim_load_binary(bytes);
  }

  /**
   * Export loaded animations as raw .nahta binary bytes.
   * @returns {Uint8Array}
   */
  exportAnimations() {
    return this._engine.anim_export_binary();
  }

  /**
   * Play a clip by name or ID.
   * @param {string} clipNameOrId
   * @param {boolean} [loop=true]
   */
  play(clipNameOrId, loop = true) {
    this._activeAnimation = clipNameOrId;
    this._animationLoop = loop;
    this._isPlaying = true;
    if (this._engine.anim_set_active_clip) {
      this._engine.anim_set_active_clip(clipNameOrId);
      this._engine.anim_set_loop(loop);
      this._engine.anim_play();
    }
  }

  playClip(clipNameOrId, loop = true) {
    this.play(clipNameOrId, loop);
  }

  playAnimation(name, loop = true) {
    this.play(name, loop);
  }

  /** Pause active animation playback. */
  pause() {
    this._isPlaying = false;
    if (this._engine.anim_pause) {
      this._engine.anim_pause();
    }
  }

  pauseClip() {
    this.pause();
  }

  stopAnimation() {
    this.pause();
  }

  /**
   * Seek animation to time in milliseconds.
   * @param {number} timeMs
   */
  seek(timeMs) {
    if (this._engine.anim_seek) {
      this._engine.anim_seek(timeMs);
    }
  }

  seekClip(timeMs) {
    this.seek(timeMs);
  }

  // ── Frame Label & State Machine API ──────────────────────────────────────────

  /**
   * Seek to a named label/marker in the active animation clip.
   * @param {string} label
   * @returns {boolean} True if label was found and playhead moved
   */
  seekToLabel(label) {
    if (this._engine.anim_seek_to_label) {
      return this._engine.anim_seek_to_label(label);
    }
    return false;
  }

  /**
   * Get the timestamp of a label in milliseconds, or -1 if not found.
   * @param {string} label
   * @returns {number}
   */
  getLabelTime(label) {
    if (this._engine.anim_get_label_time) {
      return this._engine.anim_get_label_time(label);
    }
    return -1;
  }

  /**
   * Check if current playback position is between two labels (inclusive, order-independent).
   * @param {string} labelA
   * @param {string} labelB
   * @returns {boolean}
   */
  isBetweenLabels(labelA, labelB) {
    if (this._engine.anim_is_between_labels) {
      return this._engine.anim_is_between_labels(labelA, labelB);
    }
    return false;
  }

  /**
   * Get all frame labels in the active clip as an array of {time_ms, label}.
   * @returns {Array<{time_ms: number, label: string}>}
   */
  getLabels() {
    if (!this._engine.anim_get_frame_labels_json) return [];
    try {
      return JSON.parse(this._engine.anim_get_frame_labels_json()) || [];
    } catch {
      return [];
    }
  }

  /**
   * Get all labels in a specific time range [startMs, endMs].
   * @param {number} startMs
   * @param {number} endMs
   * @returns {Array<{time_ms: number, label: string}>}
   */
  getLabelsInRange(startMs, endMs) {
    if (!this._engine.anim_get_labels_in_range) return [];
    try {
      return JSON.parse(this._engine.anim_get_labels_in_range(startMs, endMs)) || [];
    } catch {
      return [];
    }
  }

  /**
   * Get the label names that were crossed during the most recent tick.
   * @returns {string[]}
   */
  getTriggeredLabels() {
    if (!this._engine.anim_get_triggered_labels) return [];
    try {
      return JSON.parse(this._engine.anim_get_triggered_labels()) || [];
    } catch {
      return [];
    }
  }

  /**
   * Register a callback to fire when a specific frame label is crossed during playback.
   * @param {string} label
   * @param {(label: string) => void} callback
   * @returns {() => void} Unsubscribe function
   */
  onLabel(label, callback) {
    if (!this._labelListeners.has(label)) {
      this._labelListeners.set(label, new Set());
    }
    this._labelListeners.get(label).add(callback);
    return () => this.offLabel(label, callback);
  }

  /**
   * Remove a registered label callback.
   * @param {string} label
   * @param {(label: string) => void} callback
   */
  offLabel(label, callback) {
    const set = this._labelListeners.get(label);
    if (set) {
      set.delete(callback);
      if (set.size === 0) this._labelListeners.delete(label);
    }
  }

  /**
   * Register callbacks for when playback enters or exits a range between two labels.
   * Perfect for attack windows, vulnerability periods, dynamic invincibility, or combo windows.
   * @param {string} startLabel
   * @param {string} endLabel
   * @param {() => void} [onEnter] Called when entering the label range
   * @param {() => void} [onExit] Called when leaving the label range
   * @returns {() => void} Unsubscribe function
   */
  onLabelRange(startLabel, endLabel, onEnter = null, onExit = null) {
    const entry = {
      startLabel,
      endLabel,
      onEnter,
      onExit,
      wasInRange: this.isBetweenLabels(startLabel, endLabel),
    };
    this._rangeListeners.push(entry);
    return () => {
      const idx = this._rangeListeners.indexOf(entry);
      if (idx !== -1) this._rangeListeners.splice(idx, 1);
    };
  }

  /**
   * Remove all range listeners between two labels.
   * @param {string} startLabel
   * @param {string} endLabel
   */
  offLabelRange(startLabel, endLabel) {
    this._rangeListeners = this._rangeListeners.filter(
      r => !(r.startLabel === startLabel && r.endLabel === endLabel)
    );
  }

  // ── Clip Settings API ────────────────────────────────────────────────────────

  /**
   * Enable or disable physics simulation for the active clip.
   * @param {boolean} enabled
   */
  setClipPhysicsEnabled(enabled) {
    if (this._engine.anim_set_clip_physics_enabled) {
      this._engine.anim_set_clip_physics_enabled(enabled);
    }
  }

  /**
   * Check if physics is enabled for the active clip.
   * @returns {boolean}
   */
  getClipPhysicsEnabled() {
    if (this._engine.anim_get_clip_physics_enabled) {
      return this._engine.anim_get_clip_physics_enabled();
    }
    return true;
  }

  /**
   * Enable or disable smooth loop interpolation for the active clip.
   * @param {boolean} smooth
   */
  setClipSmoothLoop(smooth) {
    if (this._engine.anim_set_clip_smooth_loop) {
      this._engine.anim_set_clip_smooth_loop(smooth);
    }
  }

  /**
   * Check if smooth loop interpolation is enabled for the active clip.
   * @returns {boolean}
   */
  getClipSmoothLoop() {
    if (this._engine.anim_get_clip_smooth_loop) {
      return this._engine.anim_get_clip_smooth_loop();
    }
    return false;
  }

  // ── Particles & Visual FX API ──────────────────────────────────────────────

  /**
   * Emit a particle burst at (x, y).
   * @param {number} x
   * @param {number} y
   * @param {number} [count=32]
   * @param {'blood'|'dust'|'sparks'|'magic'} [preset='blood']
   */
  spawnParticles(x, y, count = 32, preset = 'blood') {
    if (!this._engine.anim_emit_particle_burst) return;
    const pCode = preset === 'dust' ? 1 : preset === 'sparks' ? 2 : preset === 'magic' ? 3 : 0;
    this._engine.anim_emit_particle_burst(x, y, count, pCode);
  }

  /**
   * Trigger screen shake.
   * @param {number} [intensity=0.5]
   */
  screenShake(intensity = 0.5) {
    if (this._engine.anim_trigger_screen_shake) {
      this._engine.anim_trigger_screen_shake(intensity);
    }
  }

  /**
   * Trigger hit flash.
   * @param {number} [duration=0.1]
   */
  hitFlash(duration = 0.1) {
    if (this._engine.anim_trigger_hit_flash) {
      this._engine.anim_trigger_hit_flash(duration);
    }
  }

  // ── Physics / Movement API ──────────────────────────────────────────────────

  /**
   * Inject world-space velocity (px/s) into the physics solver.
   * @param {number} vx
   * @param {number} vy
   */
  setVelocity(vx, vy) {
    this._velocity = { vx, vy };
    if (this._engine.set_velocity) {
      this._engine.set_velocity(vx, vy);
    }
  }

  /**
   * Teleport the character root to world coordinates.
   * @param {number} x
   * @param {number} y
   */
  setPosition(x, y) {
    this._position = { x, y };
    if (this._engine.set_root_position) {
      this._engine.set_root_position(x, y);
    }
  }

  /**
   * Alias for setPosition.
   * @param {number} x
   * @param {number} y
   */
  setRootPosition(x, y) {
    this.setPosition(x, y);
  }

  /**
   * Get the current character root position.
   * @returns {{x: number, y: number}}
   */
  getPosition() {
    return { ...this._position };
  }

  // ── Bounding Box ────────────────────────────────────────────────────────────

  /**
   * Returns the axis-aligned bounding box (AABB) of the current frame.
   * @returns {{x: number, y: number, w: number, h: number}}
   */
  getBoundingBox() {
    const transforms = this.getAllTransforms();
    if (!transforms || transforms.length === 0) {
      return { x: 0, y: 0, w: 0, h: 0 };
    }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    // Each transform: [id, startX, startY, endX, endY, accAngle, length]
    for (let i = 0; i < transforms.length; i += 7) {
      const sx = transforms[i + 1];
      const sy = transforms[i + 2];
      const ex = transforms[i + 3];
      const ey = transforms[i + 4];
      if (sx < minX) minX = sx;
      if (sx > maxX) maxX = sx;
      if (sy < minY) minY = sy;
      if (sy > maxY) maxY = sy;
      if (ex < minX) minX = ex;
      if (ex > maxX) maxX = ex;
      if (ey < minY) minY = ey;
      if (ey > maxY) maxY = ey;
    }
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  }

  // ── Skin API ────────────────────────────────────────────────────────────────

  /**
   * Switch the active skeleton skin by ID string.
   * @param {string} skinId
   */
  setSkin(skinId) {
    this._currentSkin = skinId;
    if (this._engine.set_skin) {
      return this._engine.set_skin(skinId);
    }
    return false;
  }

  /** @returns {string} */
  getSkin() {
    return this._currentSkin || 'default';
  }

  /**
   * Get all skin/perspective names in this character file.
   * @returns {string[]}
   */
  getSkins() {
    const raw = this._engine.skin_names_flat?.() ?? '';
    return raw ? raw.split('\n') : ['default'];
  }

  // ── Game Loop API ───────────────────────────────────────────────────────────

  /**
   * Advance physics + animation by deltaMs. Call before renderFrame.
   * @param {number} deltaMs
   */
  tick(deltaMs) {
    if (this._engine.anim_tick) {
      this._engine.anim_tick(deltaMs / 1000);
    }
    this.tickPhysics(deltaMs);
  }

  tickPhysics(deltaMs) {
    if (this._engine.tick) {
      this._engine.tick(deltaMs);
    }

    // Dispatch label events triggered during this tick
    if (this._labelListeners.size > 0 || this._rangeListeners.length > 0) {
      const triggered = this.getTriggeredLabels();
      for (const label of triggered) {
        const callbacks = this._labelListeners.get(label);
        if (callbacks) {
          callbacks.forEach(cb => {
            try { cb(label); } catch (e) { console.error(e); }
          });
        }
      }

      // Check range transitions
      for (const range of this._rangeListeners) {
        const inRange = this.isBetweenLabels(range.startLabel, range.endLabel);
        if (inRange && !range.wasInRange) {
          range.wasInRange = true;
          try { range.onEnter?.(); } catch (e) { console.error(e); }
        } else if (!inRange && range.wasInRange) {
          range.wasInRange = false;
          try { range.onExit?.(); } catch (e) { console.error(e); }
        }
      }
    }
  }

  /** Reset all dynamic physics simulation states back to the rest pose. */
  resetPhysics() {
    if (this._engine.editor_reset_physics) {
      this._engine.editor_reset_physics();
    }
  }

  /** Render one frame. Call inside your requestAnimationFrame loop. */
  renderFrame() {
    this._engine.render_frame();
  }

  /** Render a frame without clearing the shared WebGL colour buffer. */
  renderFrameNoClear() {
    this._engine.render_frame_no_clear();
  }

  /** Redraw the already-built scene using only the current camera transform. */
  renderCameraFrame() {
    this._engine.render_camera_frame();
  }

  /**
   * Render a specific draw-order range.
   * @param {number} minOrder
   * @param {number} maxOrder
   */
  renderFrameRange(minOrder, maxOrder) {
    this._engine.render_frame_range(minOrder, maxOrder);
  }

  // ── Pose / Camera / Color ───────────────────────────────────────────────────

  /**
   * Apply a pose update.
   * @param {Float32Array} flatData [id, angle, length] * N
   */
  applyPoseWithLengths(flatData) {
    this._engine.apply_pose_with_lengths(flatData);
  }

  /**
   * Set the camera zoom level.
   * @param {number} zoom (1.0 = 100%)
   */
  setZoom(zoom) {
    this._engine.set_zoom(zoom);
  }

  /**
   * Set the camera pan offset.
   * @param {number} x
   * @param {number} y
   */
  setOffset(x, y) {
    this._engine.set_offset(x, y);
  }

  /**
   * Set the background clear color (0.0 – 1.0 per channel).
   */
  setBgColor(r, g, b, a = 1.0) {
    this._engine.set_bg_color(r, g, b, a);
  }

  /**
   * Set background color from a hex string, e.g. '#1e2028'.
   * @param {string} hex
   */
  setBgColorHex(hex) {
    if (hex && hex.startsWith('#')) hex = hex.slice(1);
    if (hex && hex.length === 6) {
      const r = parseInt(hex.slice(0, 2), 16) / 255;
      const g = parseInt(hex.slice(2, 4), 16) / 255;
      const b = parseInt(hex.slice(4, 6), 16) / 255;
      this.setBgColor(r, g, b, 1.0);
    }
  }

  /**
   * Resize the WebGL viewport. Call when your canvas element changes size.
   * @param {number} width
   * @param {number} height
   */
  resize(width, height) {
    this._engine.resize(width, height);
  }

  // ── Debug / Low-level ───────────────────────────────────────────────────────

  /**
   * Retrieves all solved world-space bone transforms.
   * Returns a flat Float32Array: [id, startX, startY, endX, endY, accAngle, length] * N
   * @returns {Float32Array|null}
   */
  getAllTransforms() {
    return this._engine.get_all_transforms();
  }

  /**
   * Retrieves render statistics from the last rendered frame.
   * @returns {Float64Array|null}
   */
  getRenderStats() {
    return this._engine.get_render_stats ? this._engine.get_render_stats() : null;
  }

  /**
   * Set the actor slot / role name for this player instance.
   * "default" is the primary single-character role.
   * Multi-character clips use "default copy", "default copy 2", or custom role names.
   * @param {string} slot
   */
  setSlot(slot) {
    if (this._engine.anim_set_instance_slot) {
      this._engine.anim_set_instance_slot(slot || 'default');
    }
  }

  /**
   * Get the current actor slot / role name for this player instance.
   * @returns {string}
   */
  getSlot() {
    if (this._engine.anim_get_instance_slot) {
      return this._engine.anim_get_instance_slot();
    }
    return 'default';
  }

  // ── Bone & Hierarchy Transparency API ──────────────────────────────────────

  /**
   * Set opacity for a bone, optionally propagating down the hierarchy.
   * If boneId is 0 (root), entire character becomes transparent!
   * @param {number} boneId
   * @param {number} opacity - 0.0 (transparent) to 1.0 (opaque)
   * @param {boolean} [includeChildren=true]
   */
  setBoneTransparency(boneId, opacity, includeChildren = true) {
    if (this._engine.anim_set_bone_transparency) {
      return this._engine.anim_set_bone_transparency(Number(boneId), opacity, includeChildren);
    }
    return false;
  }

  /**
   * Get the current live opacity of a bone.
   * @param {number} boneId
   * @returns {number}
   */
  getBoneTransparency(boneId) {
    if (this._engine.anim_get_bone_transparency) {
      return this._engine.anim_get_bone_transparency(Number(boneId));
    }
    return 1.0;
  }

  /**
   * Set entire character opacity directly.
   * @param {number} opacity
   */
  setCharacterTransparency(opacity) {
    if (this._engine.anim_set_character_transparency) {
      return this._engine.anim_set_character_transparency(opacity);
    }
    return false;
  }

  /**
   * Record a keyframe for bone transparency in the active clip.
   * @param {number} timeMs
   * @param {string} boneName
   * @param {number} opacity
   * @param {boolean} [includeChildren=true]
   */
  recordBoneTransparency(timeMs, boneName, opacity, includeChildren = true) {
    if (this._engine.anim_record_bone_transparency) {
      return this._engine.anim_record_bone_transparency(timeMs, boneName, opacity, includeChildren);
    }
    return false;
  }

  /**
   * Remove a bone transparency keyframe at timeMs.
   * @param {number} timeMs
   * @param {string} boneName
   */
  removeBoneTransparency(timeMs, boneName) {
    if (this._engine.anim_remove_bone_transparency) {
      return this._engine.anim_remove_bone_transparency(timeMs, boneName);
    }
    return false;
  }

  /**
   * Retrieve JSON array of transparency events within [startMs, endMs].
   * @param {number} startMs
   * @param {number} endMs
   * @returns {Array<{time_ms:number, bone:string, opacity:number, include_children:boolean}>}
   */
  getTransparencyEvents(startMs, endMs) {
    if (this._engine.anim_get_transparency_events_json) {
      try {
        return JSON.parse(this._engine.anim_get_transparency_events_json(startMs, endMs));
      } catch {
        return [];
      }
    }
    return [];
  }

  /** Escape hatch to access the raw WASM engine directly. */
  getRawEngine() {
    return this._engine;
  }
}
