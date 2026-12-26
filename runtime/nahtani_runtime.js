/* @ts-self-types="./nahtani_runtime.d.ts" */

export class NahtaniEngine {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        NahtaniEngineFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_nahtaniengine_free(ptr, 0);
    }
    /**
     * @returns {boolean}
     */
    get is_runtime_mode() {
        const ret = wasm.__wbg_get_nahtaniengine_is_runtime_mode(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {boolean}
     */
    get is_test_mode() {
        const ret = wasm.__wbg_get_nahtaniengine_is_test_mode(this.__wbg_ptr);
        return ret !== 0;
    }
    anim_clear_clips() {
        wasm.nahtaniengine_anim_clear_clips(this.__wbg_ptr);
    }
    /**
     * @param {string} name
     * @param {number} duration_ms
     * @param {number} fps
     * @returns {string}
     */
    anim_create_clip(name, duration_ms, fps) {
        let deferred2_0;
        let deferred2_1;
        try {
            const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.nahtaniengine_anim_create_clip(this.__wbg_ptr, ptr0, len0, duration_ms, fps);
            deferred2_0 = ret[0];
            deferred2_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    /**
     * @param {string} clip_id
     * @param {string} name
     * @param {number} duration_ms
     * @param {number} fps
     * @returns {string}
     */
    anim_create_clip_with_id(clip_id, name, duration_ms, fps) {
        let deferred3_0;
        let deferred3_1;
        try {
            const ptr0 = passStringToWasm0(clip_id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ptr1 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            const ret = wasm.nahtaniengine_anim_create_clip_with_id(this.__wbg_ptr, ptr0, len0, ptr1, len1, duration_ms, fps);
            deferred3_0 = ret[0];
            deferred3_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
        }
    }
    /**
     * @param {string} clip_id
     * @returns {boolean}
     */
    anim_delete_clip(clip_id) {
        const ptr0 = passStringToWasm0(clip_id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_delete_clip(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {number} time_ms
     * @param {string} child_role
     * @returns {boolean}
     */
    anim_detach_role(time_ms, child_role) {
        const ptr0 = passStringToWasm0(child_role, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_detach_role(this.__wbg_ptr, time_ms, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {string} source_clip_id
     * @param {string} new_name
     * @returns {string}
     */
    anim_duplicate_clip(source_clip_id, new_name) {
        let deferred3_0;
        let deferred3_1;
        try {
            const ptr0 = passStringToWasm0(source_clip_id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ptr1 = passStringToWasm0(new_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            const ret = wasm.nahtaniengine_anim_duplicate_clip(this.__wbg_ptr, ptr0, len0, ptr1, len1);
            deferred3_0 = ret[0];
            deferred3_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
        }
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} count
     * @param {number} preset
     */
    anim_emit_particle_burst(x, y, count, preset) {
        wasm.nahtaniengine_anim_emit_particle_burst(this.__wbg_ptr, x, y, count, preset);
    }
    anim_end_pose() {
        wasm.nahtaniengine_anim_end_pose(this.__wbg_ptr);
    }
    /**
     * @returns {Uint8Array}
     */
    anim_export_binary() {
        const ret = wasm.nahtaniengine_anim_export_binary(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {string} clip_ids_csv
     * @returns {Uint8Array}
     */
    anim_export_binary_filter(clip_ids_csv) {
        const ptr0 = passStringToWasm0(clip_ids_csv, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_export_binary_filter(this.__wbg_ptr, ptr0, len0);
        var v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v2;
    }
    /**
     * @returns {string}
     */
    anim_export_json() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_export_json(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} clip_ids_csv
     * @returns {string}
     */
    anim_export_json_filter(clip_ids_csv) {
        let deferred2_0;
        let deferred2_1;
        try {
            const ptr0 = passStringToWasm0(clip_ids_csv, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.nahtaniengine_anim_export_json_filter(this.__wbg_ptr, ptr0, len0);
            deferred2_0 = ret[0];
            deferred2_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    /**
     * @param {number} time_ms
     * @returns {string}
     */
    anim_get_active_attachments_json(time_ms) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_active_attachments_json(this.__wbg_ptr, time_ms);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    anim_get_active_clip_id() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_active_clip_id(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    anim_get_active_clip_json() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_active_clip_json(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    anim_get_all_roles_json() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_all_roles_json(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Retrieve the LOCAL opacity of a bone (what the slider should display, 0.001–1.0).
     * This is the authored value — NOT the rendered effective value.
     * Effective = local × all ancestors' locals (multiplicative chain).
     * @param {number} bone_id
     * @returns {number}
     */
    anim_get_bone_transparency(bone_id) {
        const ret = wasm.nahtaniengine_anim_get_bone_transparency(this.__wbg_ptr, bone_id);
        return ret;
    }
    /**
     * @returns {string}
     */
    anim_get_bundle_name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_bundle_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {boolean}
     */
    anim_get_clip_physics_enabled() {
        const ret = wasm.nahtaniengine_anim_get_clip_physics_enabled(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {boolean}
     */
    anim_get_clip_smooth_loop() {
        const ret = wasm.nahtaniengine_anim_get_clip_smooth_loop(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {string}
     */
    anim_get_clips_json() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_clips_json(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    anim_get_current_frame() {
        const ret = wasm.nahtaniengine_anim_get_current_frame(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {Float32Array}
     */
    anim_get_current_pose_flat() {
        const ret = wasm.nahtaniengine_anim_get_current_pose_flat(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * JSON array of all hierarchy draw order events in the active clip within [start_ms, end_ms].
     * @param {number} start_ms
     * @param {number} end_ms
     * @returns {string}
     */
    anim_get_draw_order_events_json(start_ms, end_ms) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_draw_order_events_json(this.__wbg_ptr, start_ms, end_ms);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    anim_get_duration() {
        const ret = wasm.nahtaniengine_anim_get_duration(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    anim_get_fps() {
        const ret = wasm.nahtaniengine_anim_get_fps(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {string}
     */
    anim_get_frame_labels_json() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_frame_labels_json(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {number} start_ms
     * @param {number} end_ms
     * @returns {string}
     */
    anim_get_global_hierarchy_events_json(start_ms, end_ms) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_global_hierarchy_events_json(this.__wbg_ptr, start_ms, end_ms);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {number} time_ms
     * @returns {string}
     */
    anim_get_global_hierarchy_operations_json(time_ms) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_global_hierarchy_operations_json(this.__wbg_ptr, time_ms);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {Float32Array}
     */
    anim_get_ik_pose_flat() {
        const ret = wasm.nahtaniengine_anim_get_ik_pose_flat(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * Return the current actor slot name for this engine instance.
     * @returns {string}
     */
    anim_get_instance_slot() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_instance_slot(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {boolean}
     */
    anim_get_inverse_kinematics_enabled() {
        const ret = wasm.nahtaniengine_anim_get_inverse_kinematics_enabled(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {number} time_ms
     * @param {number} threshold_ms
     * @returns {number}
     */
    anim_get_keyframe_near_time(time_ms, threshold_ms) {
        const ret = wasm.nahtaniengine_anim_get_keyframe_near_time(this.__wbg_ptr, time_ms, threshold_ms);
        return ret;
    }
    /**
     * @returns {Uint32Array}
     */
    anim_get_keyframe_times() {
        const ret = wasm.nahtaniengine_anim_get_keyframe_times(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {string} label
     * @returns {number}
     */
    anim_get_label_time(label) {
        const ptr0 = passStringToWasm0(label, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_get_label_time(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * @param {number} start_ms
     * @param {number} end_ms
     * @returns {string}
     */
    anim_get_labels_in_range(start_ms, end_ms) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_labels_in_range(this.__wbg_ptr, start_ms, end_ms);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * JSON array of all skin_switch events in the active clip within [start_ms, end_ms].
     * Used by the timeline to render skin-switch diamond markers.
     * Format: [{"time_ms":500,"skin":"hero"}, …]
     * @param {number} start_ms
     * @param {number} end_ms
     * @returns {string}
     */
    anim_get_skin_events_json(start_ms, end_ms) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_skin_events_json(this.__wbg_ptr, start_ms, end_ms);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Return the skin names of this instance's character as a newline-
     * delimited flat string.  JS splits on '\n' to populate the dropdown.
     * @returns {string}
     */
    anim_get_skins_flat() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_skins_flat(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    anim_get_time() {
        const ret = wasm.nahtaniengine_anim_get_time(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    anim_get_total_frames() {
        const ret = wasm.nahtaniengine_anim_get_total_frames(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Get all bone transparency keyframe events within [start_ms, end_ms] as JSON.
     * @param {number} start_ms
     * @param {number} end_ms
     * @returns {string}
     */
    anim_get_transparency_events_json(start_ms, end_ms) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_transparency_events_json(this.__wbg_ptr, start_ms, end_ms);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * JSON array of draw orders whose keyframe events fired during the last tick.
     * @returns {string}
     */
    anim_get_triggered_draw_orders() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_triggered_draw_orders(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    anim_get_triggered_labels() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_triggered_labels(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * JSON array of skin names whose switch events fired during the last tick.
     * Call this after every renderFrame() / tick() to apply skin transitions
     * to the correct NahtaniPlayer in JavaScript.
     * Format: ["skin_a", "skin_b"]  (usually 0 or 1 entries per tick)
     * @returns {string}
     */
    anim_get_triggered_skins() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_anim_get_triggered_skins(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {number} bone_id
     * @returns {boolean}
     */
    anim_ik_is_bone_immune(bone_id) {
        const ret = wasm.nahtaniengine_anim_ik_is_bone_immune(this.__wbg_ptr, bone_id);
        return ret !== 0;
    }
    /**
     * @param {number} bone_id
     * @returns {boolean}
     */
    anim_ik_is_bone_pinned(bone_id) {
        const ret = wasm.nahtaniengine_anim_ik_is_bone_pinned(this.__wbg_ptr, bone_id);
        return ret !== 0;
    }
    /**
     * @param {number} bone_id
     * @param {boolean} immune
     * @param {boolean} apply_to_descendants
     * @returns {boolean}
     */
    anim_ik_set_bone_immune(bone_id, immune, apply_to_descendants) {
        const ret = wasm.nahtaniengine_anim_ik_set_bone_immune(this.__wbg_ptr, bone_id, immune, apply_to_descendants);
        return ret !== 0;
    }
    /**
     * @param {number} bone_id
     * @param {boolean} pinned
     * @returns {boolean}
     */
    anim_ik_set_bone_pinned(bone_id, pinned) {
        const ret = wasm.nahtaniengine_anim_ik_set_bone_pinned(this.__wbg_ptr, bone_id, pinned);
        return ret !== 0;
    }
    /**
     * @param {string} label_a
     * @param {string} label_b
     * @returns {boolean}
     */
    anim_is_between_labels(label_a, label_b) {
        const ptr0 = passStringToWasm0(label_a, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(label_b, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_is_between_labels(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret !== 0;
    }
    /**
     * @returns {boolean}
     */
    anim_is_loop() {
        const ret = wasm.nahtaniengine_anim_is_loop(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {boolean}
     */
    anim_is_playing() {
        const ret = wasm.nahtaniengine_anim_is_playing(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {Uint8Array} data
     * @returns {boolean}
     */
    anim_load_binary(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_load_binary(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {string} json_str
     * @returns {boolean}
     */
    anim_load_json(json_str) {
        const ptr0 = passStringToWasm0(json_str, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_load_json(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @returns {number}
     */
    anim_next_keyframe() {
        const ret = wasm.nahtaniengine_anim_next_keyframe(this.__wbg_ptr);
        return ret;
    }
    anim_pause() {
        wasm.nahtaniengine_anim_pause(this.__wbg_ptr);
    }
    anim_play() {
        wasm.nahtaniengine_anim_play(this.__wbg_ptr);
    }
    /**
     * @param {string} clip_name_or_id
     * @returns {boolean}
     */
    anim_play_clip(clip_name_or_id) {
        const ptr0 = passStringToWasm0(clip_name_or_id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_play_clip(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {number} bone_id
     * @param {number} target_x
     * @param {number} target_y
     * @param {boolean} preserve_length
     * @returns {number}
     */
    anim_pose_bone(bone_id, target_x, target_y, preserve_length) {
        const ret = wasm.nahtaniengine_anim_pose_bone(this.__wbg_ptr, bone_id, target_x, target_y, preserve_length);
        return ret;
    }
    /**
     * Frame-accurate posing method matching Character Creator Test Mode & Pose Mode.
     * Handles flexible bones (with automatic mesh rebake) and rigid bones with zero allocations.
     * @param {number} bone_id
     * @param {number} target_x
     * @param {number} target_y
     * @param {boolean} is_flexible
     * @returns {number}
     */
    anim_pose_joint(bone_id, target_x, target_y, is_flexible) {
        const ret = wasm.nahtaniengine_anim_pose_joint(this.__wbg_ptr, bone_id, target_x, target_y, is_flexible);
        return ret;
    }
    /**
     * @returns {number}
     */
    anim_prev_keyframe() {
        const ret = wasm.nahtaniengine_anim_prev_keyframe(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} time_ms
     * @param {string} source_role
     * @param {string} source_bone
     * @param {string} child_role
     * @param {number} offset_x
     * @param {number} offset_y
     * @param {number} rotation_offset
     * @returns {boolean}
     */
    anim_record_attachment(time_ms, source_role, source_bone, child_role, offset_x, offset_y, rotation_offset) {
        const ptr0 = passStringToWasm0(source_role, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(source_bone, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(child_role, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len2 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_record_attachment(this.__wbg_ptr, time_ms, ptr0, len0, ptr1, len1, ptr2, len2, offset_x, offset_y, rotation_offset);
        return ret !== 0;
    }
    /**
     * @param {string} bone_name
     * @param {number} time_ms
     * @param {number} rotation
     * @param {number} x
     * @param {number} y
     */
    anim_record_bone_keyframe(bone_name, time_ms, rotation, x, y) {
        const ptr0 = passStringToWasm0(bone_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_anim_record_bone_keyframe(this.__wbg_ptr, ptr0, len0, time_ms, rotation, x, y);
    }
    /**
     * @param {string} bone_name
     * @param {number} time_ms
     * @param {number} rotation
     * @param {number} x
     * @param {number} y
     * @param {number} length
     */
    anim_record_bone_keyframe_with_length(bone_name, time_ms, rotation, x, y, length) {
        const ptr0 = passStringToWasm0(bone_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_anim_record_bone_keyframe_with_length(this.__wbg_ptr, ptr0, len0, time_ms, rotation, x, y, length);
    }
    /**
     * Record a bone transparency keyframe at the given time (ms) in the active clip.
     * Stores the LOCAL opacity in both the clip event AND live_local_opacities so the
     * effective opacity is immediately recomputed after recording.
     * @param {number} time_ms
     * @param {string} bone_name
     * @param {number} opacity
     * @param {boolean} include_children
     * @returns {boolean}
     */
    anim_record_bone_transparency(time_ms, bone_name, opacity, include_children) {
        const ptr0 = passStringToWasm0(bone_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_record_bone_transparency(this.__wbg_ptr, time_ms, ptr0, len0, opacity, include_children);
        return ret !== 0;
    }
    /**
     * Record a named relative draw-order operation for the active role.
     * @param {number} time_ms
     * @param {string} bone
     * @param {string} relative_to
     * @param {boolean} before
     * @returns {boolean}
     */
    anim_record_draw_order(time_ms, bone, relative_to, before) {
        const ptr0 = passStringToWasm0(bone, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(relative_to, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_record_draw_order(this.__wbg_ptr, time_ms, ptr0, len0, ptr1, len1, before);
        return ret !== 0;
    }
    /**
     * @param {number} time_ms
     * @param {string} role
     * @param {string} relative_to
     * @param {boolean} before
     * @returns {boolean}
     */
    anim_record_global_hierarchy(time_ms, role, relative_to, before) {
        const ptr0 = passStringToWasm0(role, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(relative_to, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_record_global_hierarchy(this.__wbg_ptr, time_ms, ptr0, len0, ptr1, len1, before);
        return ret !== 0;
    }
    /**
     * @param {string} role
     * @param {string} bone_name
     * @param {number} time_ms
     * @param {number} rotation
     * @param {number} x
     * @param {number} y
     * @param {number} length
     */
    anim_record_role_bone_keyframe(role, bone_name, time_ms, rotation, x, y, length) {
        const ptr0 = passStringToWasm0(role, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(bone_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_anim_record_role_bone_keyframe(this.__wbg_ptr, ptr0, len0, ptr1, len1, time_ms, rotation, x, y, length);
    }
    /**
     * Record a skin_switch event keyframe at the given time (ms) in the active clip.
     * Calling this a second time at the same timestamp overwrites the previous skin.
     * Returns true if a clip was active and the event was recorded.
     * @param {number} time_ms
     * @param {string} skin_name
     * @returns {boolean}
     */
    anim_record_skin_switch(time_ms, skin_name) {
        const ptr0 = passStringToWasm0(skin_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_record_skin_switch(this.__wbg_ptr, time_ms, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {string} bone_name
     * @param {number} time_ms
     * @returns {boolean}
     */
    anim_remove_bone_keyframe(bone_name, time_ms) {
        const ptr0 = passStringToWasm0(bone_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_remove_bone_keyframe(this.__wbg_ptr, ptr0, len0, time_ms);
        return ret !== 0;
    }
    /**
     * Remove a bone transparency keyframe at the given time (ms).
     * @param {number} time_ms
     * @param {string} bone_name
     * @returns {boolean}
     */
    anim_remove_bone_transparency(time_ms, bone_name) {
        const ptr0 = passStringToWasm0(bone_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_remove_bone_transparency(this.__wbg_ptr, time_ms, ptr0, len0);
        return ret !== 0;
    }
    /**
     * Remove a hierarchy draw order keyframe at the given time (ms).
     * @param {number} time_ms
     * @returns {boolean}
     */
    anim_remove_draw_order(time_ms) {
        const ret = wasm.nahtaniengine_anim_remove_draw_order(this.__wbg_ptr, time_ms);
        return ret !== 0;
    }
    /**
     * @param {number} time_ms
     * @param {number} event_index
     * @returns {boolean}
     */
    anim_remove_event_at_index(time_ms, event_index) {
        const ret = wasm.nahtaniengine_anim_remove_event_at_index(this.__wbg_ptr, time_ms, event_index);
        return ret !== 0;
    }
    /**
     * @param {number} time_ms
     * @returns {boolean}
     */
    anim_remove_frame_label(time_ms) {
        const ret = wasm.nahtaniengine_anim_remove_frame_label(this.__wbg_ptr, time_ms);
        return ret !== 0;
    }
    /**
     * @param {number} time_ms
     * @param {string} role
     * @returns {boolean}
     */
    anim_remove_global_hierarchy(time_ms, role) {
        const ptr0 = passStringToWasm0(role, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_remove_global_hierarchy(this.__wbg_ptr, time_ms, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {number} time_ms
     * @returns {boolean}
     */
    anim_remove_keyframe(time_ms) {
        const ret = wasm.nahtaniengine_anim_remove_keyframe(this.__wbg_ptr, time_ms);
        return ret !== 0;
    }
    /**
     * @param {string} role
     * @param {string} bone_name
     * @param {number} time_ms
     * @returns {boolean}
     */
    anim_remove_role_bone_keyframe(role, bone_name, time_ms) {
        const ptr0 = passStringToWasm0(role, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(bone_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_remove_role_bone_keyframe(this.__wbg_ptr, ptr0, len0, ptr1, len1, time_ms);
        return ret !== 0;
    }
    /**
     * Remove a skin_switch event at the given time (ms).
     * Returns true if an event was found and removed.
     * @param {number} time_ms
     * @returns {boolean}
     */
    anim_remove_skin_switch(time_ms) {
        const ret = wasm.nahtaniengine_anim_remove_skin_switch(this.__wbg_ptr, time_ms);
        return ret !== 0;
    }
    /**
     * @param {string} clip_id
     * @param {string} new_name
     * @returns {boolean}
     */
    anim_rename_clip(clip_id, new_name) {
        const ptr0 = passStringToWasm0(clip_id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(new_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_rename_clip(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret !== 0;
    }
    /**
     * Rename the actor slot for ALL clips in this engine.
     * Updates every track key and skin_switch payload so the clip stays consistent.
     * @param {string} old_slot
     * @param {string} new_slot
     */
    anim_rename_slot(old_slot, new_slot) {
        const ptr0 = passStringToWasm0(old_slot, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(new_slot, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_anim_rename_slot(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
    /**
     * Render an animation pose at a requested time without changing live pose or physics state.
     * @param {number} time_ms
     * @param {boolean} skip_clear
     */
    anim_render_pose_at_time(time_ms, skip_clear) {
        wasm.nahtaniengine_anim_render_pose_at_time(this.__wbg_ptr, time_ms, skip_clear);
    }
    /**
     * Reset dynamic physics state without changing the current animated pose.
     */
    anim_reset_physics_state() {
        wasm.nahtaniengine_anim_reset_physics_state(this.__wbg_ptr);
    }
    /**
     * @param {number} time_ms
     */
    anim_seek(time_ms) {
        wasm.nahtaniengine_anim_seek(this.__wbg_ptr, time_ms);
    }
    /**
     * @param {number} frame_idx
     * @returns {number}
     */
    anim_seek_to_frame(frame_idx) {
        const ret = wasm.nahtaniengine_anim_seek_to_frame(this.__wbg_ptr, frame_idx);
        return ret >>> 0;
    }
    /**
     * @param {string} label
     * @returns {boolean}
     */
    anim_seek_to_label(label) {
        const ptr0 = passStringToWasm0(label, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_seek_to_label(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {string} clip_id
     * @returns {boolean}
     */
    anim_set_active_clip(clip_id) {
        const ptr0 = passStringToWasm0(clip_id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_set_active_clip(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {number} bone_id
     * @param {number} angle_deg
     * @returns {boolean}
     */
    anim_set_bone_angle(bone_id, angle_deg) {
        const ret = wasm.nahtaniengine_anim_set_bone_angle(this.__wbg_ptr, bone_id, angle_deg);
        return ret !== 0;
    }
    /**
     * Direct live mutation: set the LOCAL opacity for a bone.
     *
     * MULTIPLICATIVE MODEL: The slider shows this bone's LOCAL opacity (0–100%).
     * The RENDERED opacity = this bone's local × every ancestor's local.
     * A child whose parent is at 0% will ALWAYS render at 0% even if child local = 100%.
     * A child can be dimmer than its parent, never brighter.
     *
     * `include_children` is accepted for API compat but the multiplicative model
     * handles child dimming automatically — there is no need to set children's values.
     * @param {number} bone_id
     * @param {number} opacity
     * @param {boolean} _include_children
     * @returns {boolean}
     */
    anim_set_bone_transparency(bone_id, opacity, _include_children) {
        const ret = wasm.nahtaniengine_anim_set_bone_transparency(this.__wbg_ptr, bone_id, opacity, _include_children);
        return ret !== 0;
    }
    /**
     * @param {string} name
     */
    anim_set_bundle_name(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_anim_set_bundle_name(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * Set entire character transparency immediately (sets root bone local opacity).
     * Because of multiplicative inheritance, every bone's effective opacity ≤ this value.
     * @param {number} opacity
     * @returns {boolean}
     */
    anim_set_character_transparency(opacity) {
        const ret = wasm.nahtaniengine_anim_set_character_transparency(this.__wbg_ptr, opacity);
        return ret !== 0;
    }
    /**
     * @param {boolean} enabled
     */
    anim_set_clip_physics_enabled(enabled) {
        wasm.nahtaniengine_anim_set_clip_physics_enabled(this.__wbg_ptr, enabled);
    }
    /**
     * @param {boolean} smooth
     */
    anim_set_clip_smooth_loop(smooth) {
        wasm.nahtaniengine_anim_set_clip_smooth_loop(this.__wbg_ptr, smooth);
    }
    /**
     * @param {number} duration_ms
     */
    anim_set_duration(duration_ms) {
        wasm.nahtaniengine_anim_set_duration(this.__wbg_ptr, duration_ms);
    }
    /**
     * @param {number} fps
     */
    anim_set_fps(fps) {
        wasm.nahtaniengine_anim_set_fps(this.__wbg_ptr, fps);
    }
    /**
     * @param {number} time_ms
     * @param {string} label
     */
    anim_set_frame_label(time_ms, label) {
        const ptr0 = passStringToWasm0(label, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_anim_set_frame_label(this.__wbg_ptr, time_ms, ptr0, len0);
    }
    /**
     * Switch the skin of this instance, preserving its scene position and
     * applying the active animation to the target skin.
     * @param {string} skin_name
     * @returns {boolean}
     */
    anim_set_instance_skin(skin_name) {
        const ptr0 = passStringToWasm0(skin_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_anim_set_instance_skin(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * Set the actor slot name for this engine instance.
     * Call immediately after loading a character and before any recording.
     * @param {string} slot
     */
    anim_set_instance_slot(slot) {
        const ptr0 = passStringToWasm0(slot, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_anim_set_instance_slot(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {boolean} enabled
     */
    anim_set_inverse_kinematics_enabled(enabled) {
        wasm.nahtaniengine_anim_set_inverse_kinematics_enabled(this.__wbg_ptr, enabled);
    }
    /**
     * @param {boolean} loop_anim
     */
    anim_set_loop(loop_anim) {
        wasm.nahtaniengine_anim_set_loop(this.__wbg_ptr, loop_anim);
    }
    /**
     * @param {number} bone_id
     * @returns {boolean}
     */
    anim_start_pose(bone_id) {
        const ret = wasm.nahtaniengine_anim_start_pose(this.__wbg_ptr, bone_id);
        return ret !== 0;
    }
    /**
     * @param {number} dt_seconds
     */
    anim_tick(dt_seconds) {
        wasm.nahtaniengine_anim_tick(this.__wbg_ptr, dt_seconds);
    }
    /**
     * @returns {boolean}
     */
    anim_toggle_play() {
        const ret = wasm.nahtaniengine_anim_toggle_play(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {number} duration
     */
    anim_trigger_hit_flash(duration) {
        wasm.nahtaniengine_anim_trigger_hit_flash(this.__wbg_ptr, duration);
    }
    /**
     * @param {number} intensity
     */
    anim_trigger_screen_shake(intensity) {
        wasm.nahtaniengine_anim_trigger_screen_shake(this.__wbg_ptr, intensity);
    }
    /**
     * @param {number} old_time_ms
     * @param {number} new_time_ms
     * @returns {boolean}
     */
    anim_update_keyframe_time(old_time_ms, new_time_ms) {
        const ret = wasm.nahtaniengine_anim_update_keyframe_time(this.__wbg_ptr, old_time_ms, new_time_ms);
        return ret !== 0;
    }
    /**
     * Angle-only pose update — zero allocations, no re-baking.
     * @param {Float32Array} data
     */
    apply_pose_flat(data) {
        const ptr0 = passArrayF32ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_apply_pose_flat(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * Hot-path pose update: [id, angle, length] × N + optional [root_x, root_y] tail.
     * @param {Float32Array} data
     */
    apply_pose_with_lengths(data) {
        const ptr0 = passArrayF32ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_apply_pose_with_lengths(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * Add a bone to the live graph. Returns the new bone ID.
     * This also rebuilds the skeleton and re-bakes GPU mesh automatically.
     * @param {number} parent_id
     * @param {number} length
     * @param {number} local_angle
     * @param {number} thickness
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @param {number} a
     * @param {number} node_type_u32
     * @returns {number}
     */
    editor_add_bone(parent_id, length, local_angle, thickness, r, g, b, a, node_type_u32) {
        const ret = wasm.nahtaniengine_editor_add_bone(this.__wbg_ptr, parent_id, length, local_angle, thickness, r, g, b, a, node_type_u32);
        return ret >>> 0;
    }
    /**
     * Add a new physical bone gizmo in editor canvas coords (Y-down).
     * Automatically detects parent bone and binds local-space coordinates.
     * Returns the index of the newly created gizmo.
     * @param {number} ax
     * @param {number} ay
     * @param {number} bx
     * @param {number} by
     * @param {number} influence
     * @param {number} cone_ratio
     * @param {number} stiffness
     * @param {number} damping
     * @param {number} max_deform
     * @param {number} mode_u32
     * @param {Uint32Array} target_bone_ids
     * @returns {number}
     */
    editor_add_physical_gizmo(ax, ay, bx, by, influence, cone_ratio, stiffness, damping, max_deform, mode_u32, target_bone_ids) {
        const ptr0 = passArray32ToWasm0(target_bone_ids, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_editor_add_physical_gizmo(this.__wbg_ptr, ax, ay, bx, by, influence, cone_ratio, stiffness, damping, max_deform, mode_u32, ptr0, len0);
        return ret >>> 0;
    }
    /**
     * Add a polyfill. `attached_ids` is a JS Uint32Array of bone IDs in order.
     * @param {number} anchor_id
     * @param {Uint32Array} attached_ids
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @param {number} a
     * @param {boolean} use_color
     */
    editor_add_polyfill(anchor_id, attached_ids, r, g, b, a, use_color) {
        const ptr0 = passArray32ToWasm0(attached_ids, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_editor_add_polyfill(this.__wbg_ptr, anchor_id, ptr0, len0, r, g, b, a, use_color);
    }
    /**
     * @param {number} bone_id
     * @returns {boolean}
     */
    editor_begin_scale_subtree(bone_id) {
        const ret = wasm.nahtaniengine_editor_begin_scale_subtree(this.__wbg_ptr, bone_id);
        return ret !== 0;
    }
    /**
     * True when there is at least one undone snapshot to redo.
     * @returns {boolean}
     */
    editor_can_redo() {
        const ret = wasm.nahtaniengine_editor_can_redo(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * True when there is at least one snapshot to undo to.
     * The editor reads this to enable/disable its Undo button.
     * @returns {boolean}
     */
    editor_can_undo() {
        const ret = wasm.nahtaniengine_editor_can_undo(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Clear all noodle drags.
     */
    editor_clear_all_noodle_drags() {
        wasm.nahtaniengine_editor_clear_all_noodle_drags(this.__wbg_ptr);
    }
    /**
     * Clear all noodle physics configurations and states.
     */
    editor_clear_all_noodle_physics() {
        wasm.nahtaniengine_editor_clear_all_noodle_physics(this.__wbg_ptr);
    }
    /**
     * Clear graph and history — used when entering 'new character' mode.
     */
    editor_clear() {
        wasm.nahtaniengine_editor_clear(this.__wbg_ptr);
    }
    /**
     * Remove all physical gizmo bones and reset FFD state.
     */
    editor_clear_physical_gizmos() {
        wasm.nahtaniengine_editor_clear_physical_gizmos(this.__wbg_ptr);
    }
    /**
     * Remove every polyfill in the graph.
     */
    editor_clear_polyfills() {
        wasm.nahtaniengine_editor_clear_polyfills(this.__wbg_ptr);
    }
    /**
     * Delete a physical bone gizmo by index.
     * @param {number} idx
     * @returns {boolean}
     */
    editor_delete_physical_gizmo(idx) {
        const ret = wasm.nahtaniengine_editor_delete_physical_gizmo(this.__wbg_ptr, idx);
        return ret !== 0;
    }
    /**
     * Interactive noodle tip dragging in Test Mode.
     * @param {number} bone_id
     * @param {number} world_x
     * @param {number} world_y
     */
    editor_drag_noodle_tip(bone_id, world_x, world_y) {
        wasm.nahtaniengine_editor_drag_noodle_tip(this.__wbg_ptr, bone_id, world_x, world_y);
    }
    /**
     * Drag a physical gizmo handle in editor canvas coords (Y-down).
     * idx: gizmo index; handle_type: 0=anchor, 1=tip, 2=shaft
     * wx/wy: current pointer position; last_wx/last_wy: previous frame pointer position
     * After dragging, re-anchors the gizmo's local-space binding to the parent bone.
     * @param {number} idx
     * @param {number} handle_type
     * @param {number} wx
     * @param {number} wy
     * @param {number} last_wx
     * @param {number} last_wy
     */
    editor_drag_physical_gizmo(idx, handle_type, wx, wy, last_wx, last_wy) {
        wasm.nahtaniengine_editor_drag_physical_gizmo(this.__wbg_ptr, idx, handle_type, wx, wy, last_wx, last_wy);
    }
    editor_end_scale_subtree() {
        wasm.nahtaniengine_editor_end_scale_subtree(this.__wbg_ptr);
    }
    /**
     * Export the whole undo/redo stack as one rkyv bundle so the editor can
     * restore it across a page reload. The past stack is stored oldest-first
     * so replaying it in order rebuilds the same stack.
     * @returns {Uint8Array}
     */
    editor_export_history() {
        const ret = wasm.nahtaniengine_editor_export_history(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {string}
     */
    editor_get_all_bone_editor_data_json() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_editor_get_all_bone_editor_data_json(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Get ALL bone properties in a single flat Float32Array.
     * Layout per bone: [STRIDE=26 floats]
     *   [0]  id
     *   [1]  length
     *   [2]  thickness
     *   [3]  local_angle
     *   [4]  opacity
     *   [5]  curve_radius
     *   [6]  draw_order_index
     *   [7]  outline_thickness
     *   [8]  trap_start
     *   [9]  trap_end
     *   [10] type (node type u32 as f32)
     *   [11..14] color (r,g,b,a as f32)
     *   [15..18] outline_color
     *   [19..22] gradient_color
     *   [23] flags (bitfield stored as f32::from_bits)
     *   [24] locked_to_node_id
     *   [25] parent_id (u32::MAX if none)
     * @returns {Float32Array | undefined}
     */
    editor_get_all_bone_properties() {
        const ret = wasm.nahtaniengine_editor_get_all_bone_properties(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} bone_id
     * @returns {string | undefined}
     */
    editor_get_bone_label(bone_id) {
        const ret = wasm.nahtaniengine_editor_get_bone_label(this.__wbg_ptr, bone_id);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Get all properties for a bone as a Float32Array for the JS inspector.
     * @param {number} bone_id
     * @returns {Float32Array | undefined}
     */
    editor_get_bone_properties(bone_id) {
        const ret = wasm.nahtaniengine_editor_get_bone_properties(this.__wbg_ptr, bone_id);
        return ret;
    }
    /**
     * @param {number} bone_id
     * @returns {string | undefined}
     */
    editor_get_bone_source_id(bone_id) {
        const ret = wasm.nahtaniengine_editor_get_bone_source_id(this.__wbg_ptr, bone_id);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @returns {Uint32Array}
     */
    editor_get_flexible_bone_ids() {
        const ret = wasm.nahtaniengine_editor_get_flexible_bone_ids(this.__wbg_ptr);
        return ret;
    }
    /**
     * Return all bone IDs in the inspection subtree rooted at `focus_id`.
     * This matches the exact un-dimmed set of bones highlighted in the viewport.
     * @param {number} focus_id
     * @returns {Uint32Array}
     */
    editor_get_inspection_subtree(focus_id) {
        const ret = wasm.nahtaniengine_editor_get_inspection_subtree(this.__wbg_ptr, focus_id);
        return ret;
    }
    /**
     * Get the saved physics_gravity (velocity) value for a noodle bone from
     * the node graph. Returns the stored value, or 1.0 (= 100 in UI) if the
     * node does not exist or has no physics_gravity set.
     *
     * Called by JS after binary load to repopulate _noodleProps without
     * requiring the user to re-open the inspector.
     * @param {number} id
     * @returns {number}
     */
    editor_get_noodle_gravity(id) {
        const ret = wasm.nahtaniengine_editor_get_noodle_gravity(this.__wbg_ptr, id);
        return ret;
    }
    /**
     * Get current noodle points for a bone as flat [x0, y0, x1, y1, ...].
     * @param {number} id
     * @returns {Float32Array | undefined}
     */
    editor_get_noodle_points(id) {
        const ret = wasm.nahtaniengine_editor_get_noodle_points(this.__wbg_ptr, id);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v1;
    }
    /**
     * Get the saved physics_use_drawn_gravity flag for a noodle bone.
     * Returns true if not set (default).
     * @param {number} id
     * @returns {boolean}
     */
    editor_get_noodle_use_drawn_gravity(id) {
        const ret = wasm.nahtaniengine_editor_get_noodle_use_drawn_gravity(this.__wbg_ptr, id);
        return ret !== 0;
    }
    /**
     * Retrieve flat Float32Array overlay packet for editor display.
     * Layout per gizmo:
     *   [id, ax, ay_ed, bx, by_ed, sim_x, sim_y_ed, influence, cone_ratio, stiffness, damping, max_deform, mode_u32, is_selected, target_count, target_ids...]
     * @param {number} sel_idx
     * @returns {Float32Array}
     */
    editor_get_physical_gizmo_overlay_packet(sel_idx) {
        const ret = wasm.nahtaniengine_editor_get_physical_gizmo_overlay_packet(this.__wbg_ptr, sel_idx);
        return ret;
    }
    /**
     * Return the stored physical gizmos as a flat Float32Array packet in the
     * same layout that editor_set_physical_gizmos / set_gizmos expects:
     *   [id, ax, ay, bx, by, influence, cone_ratio, stiffness, damping, max_deform,
     *    mode_u32, target_count, target_id_0, target_id_1, ...]  × N gizmos
     *
     * JS calls this after editor_load_binary to rebuild its physicalBones array.
     * Note: ax/ay/bx/by are in WASM Y-up space; JS must negate Y when displaying.
     * @returns {Float32Array}
     */
    editor_get_physical_gizmos_packet() {
        const ret = wasm.nahtaniengine_editor_get_physical_gizmos_packet(this.__wbg_ptr);
        return ret;
    }
    /**
     * Packed flat array describing every polyfill:
     *   [anchor_id, r, g, b, a, use_color(0/1), attached_count, id0, id1, …, anchor_id2, …]
     * JS side iterates this to rebuild its mirror list after load.
     * @returns {Uint32Array}
     */
    editor_get_polyfills_raw() {
        const ret = wasm.nahtaniengine_editor_get_polyfills_raw(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {Uint32Array}
     */
    editor_get_sticky_bone_ids() {
        const ret = wasm.nahtaniengine_editor_get_sticky_bone_ids(this.__wbg_ptr);
        return ret;
    }
    /**
     * Check if a bone has active noodle physics.
     * @param {number} id
     * @returns {boolean}
     */
    editor_has_noodle_physics(id) {
        const ret = wasm.nahtaniengine_editor_has_noodle_physics(this.__wbg_ptr, id);
        return ret !== 0;
    }
    /**
     * Check if a bone has active physical soft-body physics or gizmo deformation.
     * @param {number} id
     * @returns {boolean}
     */
    editor_has_physical_physics(id) {
        const ret = wasm.nahtaniengine_editor_has_physical_physics(this.__wbg_ptr, id);
        return ret !== 0;
    }
    /**
     * Hit-test all physical gizmos at editor canvas coords (wx, wy, Y-down).
     * Returns [gizmo_index, handle_type] or empty array if no hit.
     * handle_type: 0=anchor, 1=tip, 2=shaft
     * @param {number} wx
     * @param {number} wy
     * @param {number} zoom
     * @param {number} sel_idx
     * @returns {Uint32Array}
     */
    editor_hit_test_physical_gizmo(wx, wy, zoom, sel_idx) {
        const ret = wasm.nahtaniengine_editor_hit_test_physical_gizmo(this.__wbg_ptr, wx, wy, zoom, sel_idx);
        return ret;
    }
    /**
     * Restore a history bundle previously written by editor_export_history().
     * Returns false (and changes nothing) if the bytes are not a valid stack.
     * @param {Uint8Array} data
     * @returns {boolean}
     */
    editor_import_history(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_editor_import_history(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {number} bone_id
     * @returns {boolean}
     */
    editor_is_bone_sticky(bone_id) {
        const ret = wasm.nahtaniengine_editor_is_bone_sticky(this.__wbg_ptr, bone_id);
        return ret !== 0;
    }
    /**
     * Load a binary .naht into the editor graph and rebuild the renderer.
     * Physical bone gizmos stored in the bundle are replayed into the physics
     * engine automatically — no extra JS call required.
     * @param {Uint8Array} data
     * @returns {boolean}
     */
    editor_load_binary(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_editor_load_binary(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * Paste an entire subtree rooted at `src_bone_id` as a child of `new_parent_bone_id`.
     * ALL cloning happens in Rust — zero JS loops, zero N rebuilds, zero CPU freeze.
     * The skeleton is rebuilt exactly ONCE after all bones are cloned.
     *
     * Returns a flat Uint32Array of [old_id, new_id, old_id2, new_id2, ...] pairs
     * so JS can remap polyfill references without touching bones.
     * @param {number} src_bone_id
     * @param {number} new_parent_bone_id
     * @returns {Uint32Array}
     */
    editor_paste_subtree(src_bone_id, new_parent_bone_id) {
        const ret = wasm.nahtaniengine_editor_paste_subtree(this.__wbg_ptr, src_bone_id, new_parent_bone_id);
        return ret;
    }
    /**
     * @param {number} src_bone_id
     * @param {number} new_parent_bone_id
     * @param {Uint32Array} allowed_ids
     * @returns {Uint32Array}
     */
    editor_paste_subtree_filtered(src_bone_id, new_parent_bone_id, allowed_ids) {
        const ptr0 = passArray32ToWasm0(allowed_ids, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_editor_paste_subtree_filtered(this.__wbg_ptr, src_bone_id, new_parent_bone_id, ptr0, len0);
        return ret;
    }
    /**
     * Number of polyfills currently in the graph.
     * @returns {number}
     */
    editor_polyfill_count() {
        const ret = wasm.nahtaniengine_editor_polyfill_count(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} factor
     * @returns {boolean}
     */
    editor_preview_scale_subtree(factor) {
        const ret = wasm.nahtaniengine_editor_preview_scale_subtree(this.__wbg_ptr, factor);
        return ret !== 0;
    }
    /**
     * Redo: re-apply last undone mutation. Rebuilds skeleton.
     * @returns {boolean}
     */
    editor_redo() {
        const ret = wasm.nahtaniengine_editor_redo(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Release interactive noodle dragging.
     * @param {number} bone_id
     */
    editor_release_noodle_drag(bone_id) {
        wasm.nahtaniengine_editor_release_noodle_drag(this.__wbg_ptr, bone_id);
    }
    /**
     * Remove a bone and all its descendants. Rebuilds skeleton.
     * @param {number} bone_id
     */
    editor_remove_bone(bone_id) {
        wasm.nahtaniengine_editor_remove_bone(this.__wbg_ptr, bone_id);
    }
    /**
     * @param {number} bone_id
     */
    editor_remove_bone_stretch_children(bone_id) {
        wasm.nahtaniengine_editor_remove_bone_stretch_children(this.__wbg_ptr, bone_id);
    }
    /**
     * Remove all polyfills whose anchor is `anchor_id`.
     * @param {number} anchor_id
     */
    editor_remove_polyfill(anchor_id) {
        wasm.nahtaniengine_editor_remove_polyfill(this.__wbg_ptr, anchor_id);
    }
    /**
     * Fast batch draw order update. Sets all bone orders in a single pass and rebuilds once.
     * @param {Uint32Array} bone_ids
     */
    editor_reorder_bones(bone_ids) {
        const ptr0 = passArray32ToWasm0(bone_ids, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_editor_reorder_bones(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {number} bone_id
     * @param {number} new_parent_id
     */
    editor_reparent_bone(bone_id, new_parent_id) {
        wasm.nahtaniengine_editor_reparent_bone(this.__wbg_ptr, bone_id, new_parent_id);
    }
    /**
     * Reset physics states and re-solve skeleton back to clean rest pose.
     */
    editor_reset_physics() {
        wasm.nahtaniengine_editor_reset_physics(this.__wbg_ptr);
    }
    /**
     * @param {number} idx
     * @param {Uint32Array} target_bone_ids
     * @returns {boolean}
     */
    editor_scope_physical_gizmo(idx, target_bone_ids) {
        const ptr0 = passArray32ToWasm0(target_bone_ids, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_editor_scope_physical_gizmo(this.__wbg_ptr, idx, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {number} bone_id
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @param {number} a
     */
    editor_set_bone_color(bone_id, r, g, b, a) {
        wasm.nahtaniengine_editor_set_bone_color(this.__wbg_ptr, bone_id, r, g, b, a);
    }
    /**
     * @param {number} bone_id
     * @param {string} data_json
     * @returns {boolean}
     */
    editor_set_bone_editor_data_json(bone_id, data_json) {
        const ptr0 = passStringToWasm0(data_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_editor_set_bone_editor_data_json(this.__wbg_ptr, bone_id, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {number} bone_id
     * @param {boolean} enabled
     */
    editor_set_bone_flexible(bone_id, enabled) {
        wasm.nahtaniengine_editor_set_bone_flexible(this.__wbg_ptr, bone_id, enabled);
    }
    /**
     * @param {number} bone_id
     * @param {string | null} [label]
     */
    editor_set_bone_label(bone_id, label) {
        var ptr0 = isLikeNone(label) ? 0 : passStringToWasm0(label, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_editor_set_bone_label(this.__wbg_ptr, bone_id, ptr0, len0);
    }
    /**
     * @param {number} bone_id
     * @param {string} source_id
     */
    editor_set_bone_source_id(bone_id, source_id) {
        const ptr0 = passStringToWasm0(source_id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_editor_set_bone_source_id(this.__wbg_ptr, bone_id, ptr0, len0);
    }
    /**
     * @param {Uint32Array} bone_ids
     * @param {boolean} enabled
     */
    editor_set_bones_sticky(bone_ids, enabled) {
        const ptr0 = passArray32ToWasm0(bone_ids, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_editor_set_bones_sticky(this.__wbg_ptr, ptr0, len0, enabled);
    }
    /**
     * Fast batch draw order setter by ID and explicit order pairs.
     * @param {Uint32Array} bone_ids
     * @param {Uint32Array} orders
     */
    editor_set_draw_orders(bone_ids, orders) {
        const ptr0 = passArray32ToWasm0(bone_ids, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray32ToWasm0(orders, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_editor_set_draw_orders(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
    /**
     * @param {number} bone_id
     * @param {number} flag_id
     * @param {boolean} value
     */
    editor_set_flag(bone_id, flag_id, value) {
        wasm.nahtaniengine_editor_set_flag(this.__wbg_ptr, bone_id, flag_id, value);
    }
    /**
     * @param {Uint32Array} bone_ids
     */
    editor_set_flexible_bone_ids(bone_ids) {
        const ptr0 = passArray32ToWasm0(bone_ids, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_editor_set_flexible_bone_ids(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {number} bone_id
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @param {number} a
     */
    editor_set_gradient_color(bone_id, r, g, b, a) {
        wasm.nahtaniengine_editor_set_gradient_color(this.__wbg_ptr, bone_id, r, g, b, a);
    }
    /**
     * @param {number} bone_id
     * @param {number} mode
     */
    editor_set_gradient_mode(bone_id, mode) {
        wasm.nahtaniengine_editor_set_gradient_mode(this.__wbg_ptr, bone_id, mode);
    }
    /**
     * Set an editor-only focus bone so its subtree remains opaque while other
     * bones are dimmed. This visual state is never written to the character graph.
     * @param {number} focus_id
     */
    editor_set_inspection_focus(focus_id) {
        wasm.nahtaniengine_editor_set_inspection_focus(this.__wbg_ptr, focus_id);
    }
    /**
     * @param {number} bone_id
     * @param {number} target_id
     */
    editor_set_locked_to_node(bone_id, target_id) {
        wasm.nahtaniengine_editor_set_locked_to_node(this.__wbg_ptr, bone_id, target_id);
    }
    /**
     * @param {number} bone_id
     * @param {number} node_type_u32
     */
    editor_set_node_type(bone_id, node_type_u32) {
        wasm.nahtaniengine_editor_set_node_type(this.__wbg_ptr, bone_id, node_type_u32);
    }
    /**
     * Set noodle/physical physics parameters for a bone.
     * @param {number} id
     * @param {boolean} enabled
     * @param {number} gravity_sag
     * @param {boolean} use_drawn_gravity
     * @param {number | null} [locked_to_node_id]
     * @param {string | null} [swing_mode]
     */
    editor_set_noodle_physics(id, enabled, gravity_sag, use_drawn_gravity, locked_to_node_id, swing_mode) {
        var ptr0 = isLikeNone(swing_mode) ? 0 : passStringToWasm0(swing_mode, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_editor_set_noodle_physics(this.__wbg_ptr, id, enabled, gravity_sag, use_drawn_gravity, isLikeNone(locked_to_node_id) ? Number.MAX_SAFE_INTEGER : (locked_to_node_id) >>> 0, ptr0, len0);
    }
    /**
     * @param {number} bone_id
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @param {number} a
     */
    editor_set_outline_color(bone_id, r, g, b, a) {
        wasm.nahtaniengine_editor_set_outline_color(this.__wbg_ptr, bone_id, r, g, b, a);
    }
    /**
     * Push the full physical gizmo bones array from JS to the FFD engine.
     *
     * # Flat float32 packet format
     * Each gizmo occupies a variable-length packet:
     *   [id, ax, ay, bx, by, influence, cone_ratio, stiffness, damping, max_deform, mode_u32,
     *    target_count, target_bone_id_0, target_bone_id_1, ...]
     *
     * `mode_u32`: 0 = ConeFrustum (default), 1 = TipAreaOnly, 2 = UniformCylinder.
     * `target_count` = 0 means "deform all bones" (gizmo targets every skeleton bone).
     *
     * Call this from PhysicsHubTool.js after any add / edit / delete of physical bones.
     * @param {Float32Array} data
     */
    editor_set_physical_gizmos(data) {
        const ptr0 = passArrayF32ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_editor_set_physical_gizmos(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * Alias for editor_set_test_mode
     * @param {boolean} enabled
     */
    editor_set_physics_test_mode(enabled) {
        wasm.nahtaniengine_editor_set_physics_test_mode(this.__wbg_ptr, enabled);
    }
    /**
     * @param {number} bone_id
     * @param {number} property
     * @param {number} value
     */
    editor_set_property_f32(bone_id, property, value) {
        wasm.nahtaniengine_editor_set_property_f32(this.__wbg_ptr, bone_id, property, value);
    }
    /**
     * Enable or disable Test Mode.
     * When false (Edit Mode): the FFD physics simulation is fully frozen so
     * no mesh deformation or gizmo jitter occurs while authoring the character.
     * When true (Test Mode): full physics simulation runs every tick.
     * @param {boolean} is_test
     */
    editor_set_test_mode(is_test) {
        wasm.nahtaniengine_editor_set_test_mode(this.__wbg_ptr, is_test);
    }
    /**
     * Push current graph state onto the undo stack.
     */
    editor_snapshot() {
        wasm.nahtaniengine_editor_snapshot(this.__wbg_ptr);
    }
    /**
     * Split a bone into two equal halves at its midpoint.
     * The original bone is shortened to half length; a new child bone is added
     * with the remaining half length and angle 0; all existing children of the
     * original bone are reparented to the new half. Returns the ID of the new bone.
     * @param {number} bone_id
     * @returns {number}
     */
    editor_split_bone(bone_id) {
        const ret = wasm.nahtaniengine_editor_split_bone(this.__wbg_ptr, bone_id);
        return ret >>> 0;
    }
    /**
     * Undo: restore previous graph state. Rebuilds skeleton.
     * @returns {boolean}
     */
    editor_undo() {
        const ret = wasm.nahtaniengine_editor_undo(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Unscope a physical bone gizmo (clear targeted bones) by index.
     * @param {number} idx
     * @returns {boolean}
     */
    editor_unscope_physical_gizmo(idx) {
        const ret = wasm.nahtaniengine_editor_unscope_physical_gizmo(this.__wbg_ptr, idx);
        return ret !== 0;
    }
    /**
     * Update a property on a physical bone gizmo.
     * prop_id: 0=influence, 1=cone, 2=stiffness, 3=damping, 4=limit, 5=mode
     * @param {number} idx
     * @param {number} prop_id
     * @param {number} value
     * @returns {boolean}
     */
    editor_update_physical_gizmo_prop(idx, prop_id, value) {
        const ret = wasm.nahtaniengine_editor_update_physical_gizmo_prop(this.__wbg_ptr, idx, prop_id, value);
        return ret !== 0;
    }
    /**
     * Export the entire character as a binary .naht Uint8Array.
     * `name` is written into the bundle so the character carries its own name
     * instead of it being inferred from the file's name on disk.
     *
     * Before serializing, the live GizmoConfig list is flushed into the graph
     * so physical-bone gizmos are persisted inside the .naht file.
     * @param {string | null} [name]
     * @returns {Uint8Array}
     */
    export_binary(name) {
        var ptr0 = isLikeNone(name) ? 0 : passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_export_binary(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Returns the IDs of all bones actively driven by animation keyframes at current timeline position.
     * @returns {Uint32Array}
     */
    get_active_driven_bone_ids() {
        const ret = wasm.nahtaniengine_get_active_driven_bone_ids(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {Float32Array | undefined}
     */
    get_all_transforms() {
        const ret = wasm.nahtaniengine_get_all_transforms(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get_bone_count() {
        const ret = wasm.nahtaniengine_get_bone_count(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * All solved transforms: [id, startX, startY, endX, endY, accAngle, length] × N
     * @param {number} bone_id
     * @returns {number}
     */
    get_bone_local_angle(bone_id) {
        const ret = wasm.nahtaniengine_get_bone_local_angle(this.__wbg_ptr, bone_id);
        return ret;
    }
    /**
     * @param {number} bone_id
     * @returns {string}
     */
    get_bone_name(bone_id) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_get_bone_name(this.__wbg_ptr, bone_id);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The character's own name, as stored in the live graph.
     * @returns {string}
     */
    get_character_name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_get_character_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Retrieve full coordinates of all physical bone gizmos as flat [ax, ay, bx, by, sim_x, sim_y] × N
     * @returns {Float32Array}
     */
    get_physical_gizmo_coords() {
        const ret = wasm.nahtaniengine_get_physical_gizmo_coords(this.__wbg_ptr);
        return ret;
    }
    /**
     * Retrieve simulated positions of all physical bone gizmos as flat [x0, y0, x1, y1, ...]
     * @returns {Float32Array}
     */
    get_physical_gizmo_positions() {
        const ret = wasm.nahtaniengine_get_physical_gizmo_positions(this.__wbg_ptr);
        return ret;
    }
    /**
     * Retrieve simulated positions of active lattice mesh particles as flat [bone_id, x, y, weight, ...]
     * @returns {Float32Array}
     */
    get_physical_lattice_particles() {
        const ret = wasm.nahtaniengine_get_physical_lattice_particles(this.__wbg_ptr);
        return ret;
    }
    /**
     * Return fine-grained render stats from the most recent render_frame call.
     * @returns {Float64Array}
     */
    get_render_stats() {
        const ret = wasm.nahtaniengine_get_render_stats(this.__wbg_ptr);
        return ret;
    }
    /**
     * Returns true if any physics solver has active configurations.
     * @returns {boolean}
     */
    has_physics() {
        const ret = wasm.nahtaniengine_has_physics(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {boolean}
     */
    is_loaded() {
        const ret = wasm.nahtaniengine_is_loaded(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Load a character from a .naht binary byte slice.
     * Zero-copy rkyv read → bakes all GPU meshes once. Never call on hot path.
     * @param {Uint8Array} data
     * @returns {boolean}
     */
    load_character(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_load_character(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * Drag a bone tip to world coords (x, y). Rust does all the math.
     * Single ECS write + single O(N) solve — zero redundant passes.
     * @param {number} bone_id
     * @param {number} x
     * @param {number} y
     */
    move_bone_end(bone_id, x, y) {
        wasm.nahtaniengine_move_bone_end(this.__wbg_ptr, bone_id, x, y);
    }
    /**
     * Moves a bone tip and preserves the absolute world-space endpoints of all descendants
     * by adjusting direct children's lengths/angles and counter-rotating grandchildren (O(children) instead of O(N^2)).
     * @param {number} bone_id
     * @param {number} x
     * @param {number} y
     */
    move_bone_end_stretch_children(bone_id, x, y) {
        wasm.nahtaniengine_move_bone_end_stretch_children(this.__wbg_ptr, bone_id, x, y);
    }
    /**
     * Relocate the root bone while preserving 100% of all descendants' absolute world endpoints.
     * Direct children stretch and counter-rotate; grandchildren counter-rotate;
     * the rest of the character and all attached physical gizmos stay 100% frozen in place.
     * @param {number} x
     * @param {number} y
     */
    move_root_stretch_children(x, y) {
        wasm.nahtaniengine_move_root_stretch_children(this.__wbg_ptr, x, y);
    }
    /**
     * @param {HTMLCanvasElement} canvas
     */
    constructor(canvas) {
        const ret = wasm.nahtaniengine_new(canvas);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        NahtaniEngineFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Read the animation bundle name stored inside a .nahta without mutating engine state.
     * Returns None if the bytes are not a valid .nahta bundle.
     * @param {Uint8Array} data
     * @returns {string | undefined}
     */
    static peek_animation_bundle_name(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_peek_animation_bundle_name(ptr0, len0);
        let v2;
        if (ret[0] !== 0) {
            v2 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v2;
    }
    /**
     * Read the character name stored inside a .nahtb without mutating the graph.
     * Returns None if the bytes are not a valid bundle.
     * @param {Uint8Array} data
     * @returns {string | undefined}
     */
    static peek_character_name(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_peek_character_name(ptr0, len0);
        let v2;
        if (ret[0] !== 0) {
            v2 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v2;
    }
    /**
     * Return the number of frames required to cover a clip duration.
     * @param {number} duration_ms
     * @param {number} fps
     * @returns {number}
     */
    professional_video_export_frame_count(duration_ms, fps) {
        const ret = wasm.nahtaniengine_professional_video_export_frame_count(this.__wbg_ptr, duration_ms, fps);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] >>> 0;
    }
    /**
     * Return the exact timestamp for a video-export frame, in milliseconds.
     * @param {number} frame_index
     * @param {number} fps
     * @returns {number}
     */
    professional_video_export_frame_time_ms(frame_index, fps) {
        const ret = wasm.nahtaniengine_professional_video_export_frame_time_ms(this.__wbg_ptr, frame_index, fps);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    render_camera_frame() {
        wasm.nahtaniengine_render_camera_frame(this.__wbg_ptr);
    }
    /**
     * Render one frame. Call at the top of requestAnimationFrame.
     */
    render_frame() {
        wasm.nahtaniengine_render_frame(this.__wbg_ptr);
    }
    /**
     * Render a frame WITHOUT clearing the WebGL colour buffer first.
     * Call this on the 2nd, 3rd, … instance so each character is drawn
     * additively on top of the previous one on the shared canvas.
     */
    render_frame_no_clear() {
        wasm.nahtaniengine_render_frame_no_clear(this.__wbg_ptr);
    }
    /**
     * Render a draw-order range.
     * @param {number} min_order
     * @param {number} max_order
     */
    render_frame_range(min_order, max_order) {
        wasm.nahtaniengine_render_frame_range(this.__wbg_ptr, min_order, max_order);
    }
    /**
     * Render editor bone gizmos & selection lines on top of the character in WebGL (< 0.05 ms for 30000+ bones).
     * @param {number} selected_id
     * @param {boolean} hide_static
     * @param {boolean} hide_non_static
     * @param {Uint32Array} polyfill_targets
     * @param {boolean} move_children
     * @param {boolean} show_selection_lines
     */
    render_gizmos(selected_id, hide_static, hide_non_static, polyfill_targets, move_children, show_selection_lines) {
        const ptr0 = passArray32ToWasm0(polyfill_targets, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_render_gizmos(this.__wbg_ptr, selected_id, hide_static, hide_non_static, ptr0, len0, move_children, show_selection_lines);
    }
    /**
     * @param {number} width
     * @param {number} height
     */
    resize(width, height) {
        wasm.nahtaniengine_resize(this.__wbg_ptr, width, height);
    }
    /**
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @param {number} a
     */
    set_base_color(r, g, b, a) {
        wasm.nahtaniengine_set_base_color(this.__wbg_ptr, r, g, b, a);
    }
    /**
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @param {number} a
     */
    set_bg_color(r, g, b, a) {
        wasm.nahtaniengine_set_bg_color(this.__wbg_ptr, r, g, b, a);
    }
    /**
     * Set the character's name in the live graph (persisted on next export).
     * @param {string} name
     */
    set_character_name(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_set_character_name(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * Push the full physical gizmo bones array from JS to the FFD engine.
     * Exposes set_gizmos() matching the user request and standard bridge API.
     * @param {Float32Array} data
     */
    set_gizmos(data) {
        const ptr0 = passArrayF32ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.nahtaniengine_set_gizmos(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {number} x
     * @param {number} y
     */
    set_offset(x, y) {
        wasm.nahtaniengine_set_offset(this.__wbg_ptr, x, y);
    }
    /**
     * @param {number} x
     * @param {number} y
     */
    set_root_position(x, y) {
        wasm.nahtaniengine_set_root_position(this.__wbg_ptr, x, y);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} rotation
     */
    set_root_transform(x, y, rotation) {
        wasm.nahtaniengine_set_root_transform(this.__wbg_ptr, x, y, rotation);
    }
    /**
     * Enable or disable Runtime Mode (default: true).
     * When true: physics simulation runs continuously during gameplay/standalone tests.
     * @param {boolean} is_runtime
     */
    set_runtime_mode(is_runtime) {
        wasm.nahtaniengine_set_runtime_mode(this.__wbg_ptr, is_runtime);
    }
    /**
     * Switch to the skin named `name`. Rebuilds skeleton and physics.
     * Returns true if the skin was found and activated.
     * @param {string} name
     * @returns {boolean}
     */
    set_skin(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_set_skin(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {number} zoom
     */
    set_zoom(zoom) {
        wasm.nahtaniengine_set_zoom(this.__wbg_ptr, zoom);
    }
    /**
     * Index of the currently active skin.
     * @returns {number}
     */
    skin_active_index() {
        const ret = wasm.nahtaniengine_skin_active_index(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Replay graph.physical_gizmos back into the physics engine.
     * Called after editor_load_binary / undo / redo so the FFD system is
     * fully operational without requiring a separate JS call.
     * Total number of skins (perspectives/character packs) in this .naht file.
     * @returns {number}
     */
    skin_count() {
        const ret = wasm.nahtaniengine_skin_count(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Create a new blank skin named `name` and switch to it.
     * Returns the index of the new skin.
     * @param {string} name
     * @returns {number}
     */
    skin_create(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_skin_create(this.__wbg_ptr, ptr0, len0);
        return ret >>> 0;
    }
    /**
     * Delete the skin at `index`. Switches to skin 0 if deleting the active skin.
     * Cannot delete the last skin — returns false.
     * @param {number} index
     * @returns {boolean}
     */
    skin_delete(index) {
        const ret = wasm.nahtaniengine_skin_delete(this.__wbg_ptr, index);
        return ret !== 0;
    }
    /**
     * Deep-copy the skin at `src_index` as a new skin named `new_name`.
     * Does NOT switch to the new skin — call skin_switch() separately if desired.
     * Returns the new skin's index, or u32::MAX on failure.
     * @param {number} src_index
     * @param {string} new_name
     * @returns {number}
     */
    skin_duplicate(src_index, new_name) {
        const ptr0 = passStringToWasm0(new_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_skin_duplicate(this.__wbg_ptr, src_index, ptr0, len0);
        return ret >>> 0;
    }
    /**
     * Name of the skin at `index`. Returns empty string if out of bounds.
     * @param {number} index
     * @returns {string}
     */
    skin_get_name(index) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_skin_get_name(this.__wbg_ptr, index);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Return all skin names as a newline-delimited string.
     * JS splits on '\n' to get the array. Avoids allocating a JS Array.
     * @returns {string}
     */
    skin_names_flat() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.nahtaniengine_skin_names_flat(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Rename the skin at `index`.
     * @param {number} index
     * @param {string} new_name
     * @returns {boolean}
     */
    skin_rename(index, new_name) {
        const ptr0 = passStringToWasm0(new_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.nahtaniengine_skin_rename(this.__wbg_ptr, index, ptr0, len0);
        return ret !== 0;
    }
    /**
     * Switch to a skin's independently-authored state. Used by Character Creator.
     * Returns false if the index is out of bounds.
     * @param {number} index
     * @returns {boolean}
     */
    skin_switch(index) {
        const ret = wasm.nahtaniengine_skin_switch(this.__wbg_ptr, index);
        return ret !== 0;
    }
    /**
     * Advance physics simulation and animations.
     * Standard player/game engine API matching NahtaniPlayer.tick(deltaMs).
     * Has NO effect in CC Edit Mode (!is_test_mode && !is_runtime_mode) — this is the
     * primary guard that prevents ANY FFD deformation in the character creator.
     * @param {number} delta_time
     */
    tick(delta_time) {
        wasm.nahtaniengine_tick(this.__wbg_ptr, delta_time);
    }
    /**
     * Test Mode / legacy API alias.
     * @param {number} dt
     */
    tick_physics_test(dt) {
        wasm.nahtaniengine_tick_physics_test(this.__wbg_ptr, dt);
    }
    /**
     * Translate an entire bone (both endpoints) by moving its start to (new_start_x, new_start_y).
     * Parent stretches to meet the new start. Children stretch to meet the new end.
     * Grandchildren counter-rotate so all descendants stay 100% stationary.
     * @param {number} bone_id
     * @param {number} new_start_x
     * @param {number} new_start_y
     */
    translate_bone(bone_id, new_start_x, new_start_y) {
        wasm.nahtaniengine_translate_bone(this.__wbg_ptr, bone_id, new_start_x, new_start_y);
    }
    /**
     * @param {boolean} arg0
     */
    set is_runtime_mode(arg0) {
        wasm.__wbg_set_nahtaniengine_is_runtime_mode(this.__wbg_ptr, arg0);
    }
    /**
     * @param {boolean} arg0
     */
    set is_test_mode(arg0) {
        wasm.__wbg_set_nahtaniengine_is_test_mode(this.__wbg_ptr, arg0);
    }
}
if (Symbol.dispose) NahtaniEngine.prototype[Symbol.dispose] = NahtaniEngine.prototype.free;

export function init_panic_hook() {
    wasm.init_panic_hook();
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg___wbindgen_boolean_get_5b446f51afd21013: function(arg0) {
            const v = arg0;
            const ret = typeof(v) === 'boolean' ? v : undefined;
            return isLikeNone(ret) ? 0xFFFFFF : ret ? 1 : 0;
        },
        __wbg___wbindgen_debug_string_4687d8d8c2017d52: function(arg0, arg1) {
            const ret = debugString(arg1);
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_is_undefined_8865fb403f8fe9d8: function(arg0) {
            const ret = arg0 === undefined;
            return ret;
        },
        __wbg___wbindgen_number_get_2e0e7dee9f701a71: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'number' ? obj : undefined;
            getDataViewMemory0().setFloat64(arg0 + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
        },
        __wbg___wbindgen_throw_41e9ee4f547fc59a: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_activeTexture_11079673eac5c921: function(arg0, arg1) {
            arg0.activeTexture(arg1 >>> 0);
        },
        __wbg_attachShader_9567ae57af6746d5: function(arg0, arg1, arg2) {
            arg0.attachShader(arg1, arg2);
        },
        __wbg_bindBuffer_0324f62b876c4403: function(arg0, arg1, arg2) {
            arg0.bindBuffer(arg1 >>> 0, arg2);
        },
        __wbg_bindFramebuffer_378eb18ef219d37a: function(arg0, arg1, arg2) {
            arg0.bindFramebuffer(arg1 >>> 0, arg2);
        },
        __wbg_bindTexture_3cf008f256f3ed99: function(arg0, arg1, arg2) {
            arg0.bindTexture(arg1 >>> 0, arg2);
        },
        __wbg_blendFunc_589e4252bb396484: function(arg0, arg1, arg2) {
            arg0.blendFunc(arg1 >>> 0, arg2 >>> 0);
        },
        __wbg_bufferData_5fa44d94fe7a3878: function(arg0, arg1, arg2, arg3) {
            arg0.bufferData(arg1 >>> 0, arg2, arg3 >>> 0);
        },
        __wbg_bufferSubData_8609cd8a2c013181: function(arg0, arg1, arg2, arg3) {
            arg0.bufferSubData(arg1 >>> 0, arg2, arg3);
        },
        __wbg_clearColor_796427e8ac60fe14: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.clearColor(arg1, arg2, arg3, arg4);
        },
        __wbg_clear_cb96796cc568b7c8: function(arg0, arg1) {
            arg0.clear(arg1 >>> 0);
        },
        __wbg_compileShader_c2b53ff3a8851f60: function(arg0, arg1) {
            arg0.compileShader(arg1);
        },
        __wbg_createBuffer_ffe613371d42cfd3: function(arg0) {
            const ret = arg0.createBuffer();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createFramebuffer_2c6b5b0f49c88e5d: function(arg0) {
            const ret = arg0.createFramebuffer();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createProgram_cbf448e6f18a9402: function(arg0) {
            const ret = arg0.createProgram();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createShader_6c1a2295587878a5: function(arg0, arg1) {
            const ret = arg0.createShader(arg1 >>> 0);
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createTexture_5f2583508ebe379b: function(arg0) {
            const ret = arg0.createTexture();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_disableVertexAttribArray_c4c8af1f9e4120d4: function(arg0, arg1) {
            arg0.disableVertexAttribArray(arg1 >>> 0);
        },
        __wbg_drawArraysInstanced_9b44aa78a087154d: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.drawArraysInstanced(arg1 >>> 0, arg2, arg3, arg4);
        },
        __wbg_drawArrays_08872e02fb57b847: function(arg0, arg1, arg2, arg3) {
            arg0.drawArrays(arg1 >>> 0, arg2, arg3);
        },
        __wbg_drawElementsInstanced_d7c396aa034159b6: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.drawElementsInstanced(arg1 >>> 0, arg2, arg3 >>> 0, arg4, arg5);
        },
        __wbg_drawElements_c8988ba71de1101a: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.drawElements(arg1 >>> 0, arg2, arg3 >>> 0, arg4);
        },
        __wbg_enableVertexAttribArray_d52693866bc8b8dd: function(arg0, arg1) {
            arg0.enableVertexAttribArray(arg1 >>> 0);
        },
        __wbg_enable_cb4fc19b51148c37: function(arg0, arg1) {
            arg0.enable(arg1 >>> 0);
        },
        __wbg_error_757e9472f8410341: function(arg0, arg1) {
            let deferred0_0;
            let deferred0_1;
            try {
                deferred0_0 = arg0;
                deferred0_1 = arg1;
                console.error(getStringFromWasm0(arg0, arg1));
            } finally {
                wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
            }
        },
        __wbg_error_c9cf3fc2064683a9: function(arg0) {
            console.error(arg0);
        },
        __wbg_framebufferTexture2D_73c52f23ec33aa22: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.framebufferTexture2D(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4, arg5);
        },
        __wbg_getAttribLocation_5071f5fc51f90b1a: function(arg0, arg1, arg2, arg3) {
            const ret = arg0.getAttribLocation(arg1, getStringFromWasm0(arg2, arg3));
            return ret;
        },
        __wbg_getContext_051324720aa5b7e8: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = arg0.getContext(getStringFromWasm0(arg1, arg2), arg3);
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        }, arguments); },
        __wbg_getExtension_abfda2c5db286b07: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.getExtension(getStringFromWasm0(arg1, arg2));
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        }, arguments); },
        __wbg_getParameter_974595a6624c6c10: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.getParameter(arg1 >>> 0);
            return ret;
        }, arguments); },
        __wbg_getProgramInfoLog_3276b294d6d42fe2: function(arg0, arg1, arg2) {
            const ret = arg1.getProgramInfoLog(arg2);
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_getProgramParameter_fc7124bb9fb7c675: function(arg0, arg1, arg2) {
            const ret = arg0.getProgramParameter(arg1, arg2 >>> 0);
            return ret;
        },
        __wbg_getShaderInfoLog_7e0cbba353ca95da: function(arg0, arg1, arg2) {
            const ret = arg1.getShaderInfoLog(arg2);
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_getShaderParameter_745acf10b8e45e31: function(arg0, arg1, arg2) {
            const ret = arg0.getShaderParameter(arg1, arg2 >>> 0);
            return ret;
        },
        __wbg_getUniformLocation_50ba45dade572703: function(arg0, arg1, arg2, arg3) {
            const ret = arg0.getUniformLocation(arg1, getStringFromWasm0(arg2, arg3));
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_height_fc97e1a0c2e7331f: function(arg0) {
            const ret = arg0.height;
            return ret;
        },
        __wbg_instanceof_WebGl2RenderingContext_64c994c14c0790fb: function(arg0) {
            let result;
            try {
                result = arg0 instanceof WebGL2RenderingContext;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Window_82d71df4eddf88bc: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Window;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_linkProgram_acdc299c43d734a0: function(arg0, arg1) {
            arg0.linkProgram(arg1);
        },
        __wbg_new_227d7c05414eb861: function() {
            const ret = new Error();
            return ret;
        },
        __wbg_new_617a8cdb8bb1130e: function() {
            const ret = new Object();
            return ret;
        },
        __wbg_new_63c4c65d2534e5d3: function(arg0) {
            const ret = new Float32Array(arg0);
            return ret;
        },
        __wbg_new_74cd12440f4b8e4e: function(arg0) {
            const ret = new Uint32Array(arg0);
            return ret;
        },
        __wbg_new_c0cfdc72bf7dee4d: function(arg0) {
            const ret = new Float64Array(arg0);
            return ret;
        },
        __wbg_new_from_slice_37a3c3a194266cb8: function(arg0, arg1) {
            const ret = new Uint32Array(getArrayU32FromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_from_slice_9a868026ffa4208a: function(arg0, arg1) {
            const ret = new Uint8Array(getArrayU8FromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_with_length_31d0d732d07f3195: function(arg0) {
            const ret = new Uint32Array(arg0 >>> 0);
            return ret;
        },
        __wbg_now_aa4ccb83129e9e55: function() {
            const ret = Date.now();
            return ret;
        },
        __wbg_now_d0b7f4bea9f38490: function(arg0) {
            const ret = arg0.now();
            return ret;
        },
        __wbg_performance_d0d7b03fc649b694: function(arg0) {
            const ret = arg0.performance;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_set_145a351398b48c65: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = Reflect.set(arg0, arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_shaderSource_c8812639b47d87b9: function(arg0, arg1, arg2, arg3) {
            arg0.shaderSource(arg1, getStringFromWasm0(arg2, arg3));
        },
        __wbg_slice_cc123dd32a164c69: function(arg0, arg1, arg2) {
            const ret = arg0.slice(arg1 >>> 0, arg2 >>> 0);
            return ret;
        },
        __wbg_stack_3b0d974bbf31e44f: function(arg0, arg1) {
            const ret = arg1.stack;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_static_accessor_GLOBAL_266715b9d96ba635: function() {
            const ret = typeof global === 'undefined' ? null : global;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_GLOBAL_THIS_10fb7dc1ae063179: function() {
            const ret = typeof globalThis === 'undefined' ? null : globalThis;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_SELF_0b583911f537483a: function() {
            const ret = typeof self === 'undefined' ? null : self;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_WINDOW_d7f903d1508cbdc4: function() {
            const ret = typeof window === 'undefined' ? null : window;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_texImage2D_ca3d0fe24620ec85: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.texImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8 >>> 0, arg9);
        }, arguments); },
        __wbg_texParameteri_7864076abcdb03e0: function(arg0, arg1, arg2, arg3) {
            arg0.texParameteri(arg1 >>> 0, arg2 >>> 0, arg3);
        },
        __wbg_texSubImage2D_5e90c7a719d40256: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.texSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8 >>> 0, arg9);
        }, arguments); },
        __wbg_uniform1f_b5856e35a43b65a1: function(arg0, arg1, arg2) {
            arg0.uniform1f(arg1, arg2);
        },
        __wbg_uniform1i_531b98c4a7177366: function(arg0, arg1, arg2) {
            arg0.uniform1i(arg1, arg2);
        },
        __wbg_uniform2f_a92b5bb95dc5b4d9: function(arg0, arg1, arg2, arg3) {
            arg0.uniform2f(arg1, arg2, arg3);
        },
        __wbg_useProgram_e075c2902e420761: function(arg0, arg1) {
            arg0.useProgram(arg1);
        },
        __wbg_vertexAttribDivisor_7575d382215322f7: function(arg0, arg1, arg2) {
            arg0.vertexAttribDivisor(arg1 >>> 0, arg2 >>> 0);
        },
        __wbg_vertexAttribPointer_24b495e18df325dc: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
            arg0.vertexAttribPointer(arg1 >>> 0, arg2, arg3 >>> 0, arg4 !== 0, arg5, arg6);
        },
        __wbg_viewport_16936692526e2ce6: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.viewport(arg1, arg2, arg3, arg4);
        },
        __wbg_warn_13abc63e0d4b3527: function(arg0) {
            console.warn(arg0);
        },
        __wbg_width_3d0dce3d9892e35e: function(arg0) {
            const ret = arg0.width;
            return ret;
        },
        __wbindgen_generic_0000000000000001: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(F32)) -> NamedExternref("Float32Array")`.
            const ret = getArrayF32FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_0000000000000002: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(F64)) -> NamedExternref("Float64Array")`.
            const ret = getArrayF64FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_0000000000000003: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(U16)) -> NamedExternref("Uint16Array")`.
            const ret = getArrayU16FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_0000000000000004: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(U32)) -> NamedExternref("Uint32Array")`.
            const ret = getArrayU32FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_0000000000000005: function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            const offset = table.grow(4);
            table.set(0, undefined);
            table.set(offset + 0, undefined);
            table.set(offset + 1, null);
            table.set(offset + 2, true);
            table.set(offset + 3, false);
        },
    };
    return {
        __proto__: null,
        "./nahtani_runtime_bg.js": import0,
    };
}

const NahtaniEngineFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_nahtaniengine_free(ptr, 1));

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_externrefs.set(idx, obj);
    return idx;
}

function debugString(val) {
    // primitive types
    const type = typeof val;
    if (type == 'number' || type == 'boolean' || val == null) {
        return  `${val}`;
    }
    if (type == 'string') {
        return `"${val}"`;
    }
    if (type == 'symbol') {
        const description = val.description;
        if (description == null) {
            return 'Symbol';
        } else {
            return `Symbol(${description})`;
        }
    }
    if (type == 'function') {
        const name = val.name;
        if (typeof name == 'string' && name.length > 0) {
            return `Function(${name})`;
        } else {
            return 'Function';
        }
    }
    // objects
    if (Array.isArray(val)) {
        const length = val.length;
        let debug = '[';
        if (length > 0) {
            debug += debugString(val[0]);
        }
        for(let i = 1; i < length; i++) {
            debug += ', ' + debugString(val[i]);
        }
        debug += ']';
        return debug;
    }
    // Test for built-in
    const builtInMatches = /\[object ([^\]]+)\]/.exec(toString.call(val));
    let className;
    if (builtInMatches && builtInMatches.length > 1) {
        className = builtInMatches[1];
    } else {
        // Failed to match the standard '[object ClassName]'
        return toString.call(val);
    }
    if (className == 'Object') {
        // we're a user defined class or Object
        // JSON.stringify avoids problems with cycles, and is generally much
        // easier than looping through ownProperties of `val`.
        try {
            return 'Object(' + JSON.stringify(val) + ')';
        } catch (_) {
            return 'Object';
        }
    }
    // errors
    if (val instanceof Error) {
        return `${val.name}: ${val.message}\n${val.stack}`;
    }
    // TODO we could test for more things here, like `Set`s and `Map`s.
    return className;
}

function getArrayF32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

function getArrayF64FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat64ArrayMemory0().subarray(ptr / 8, ptr / 8 + len);
}

function getArrayU16FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint16ArrayMemory0().subarray(ptr / 2, ptr / 2 + len);
}

function getArrayU32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

let cachedFloat32ArrayMemory0 = null;
function getFloat32ArrayMemory0() {
    if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) {
        cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
    }
    return cachedFloat32ArrayMemory0;
}

let cachedFloat64ArrayMemory0 = null;
function getFloat64ArrayMemory0() {
    if (cachedFloat64ArrayMemory0 === null || cachedFloat64ArrayMemory0.byteLength === 0) {
        cachedFloat64ArrayMemory0 = new Float64Array(wasm.memory.buffer);
    }
    return cachedFloat64ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    return decodeText(ptr >>> 0, len);
}

let cachedUint16ArrayMemory0 = null;
function getUint16ArrayMemory0() {
    if (cachedUint16ArrayMemory0 === null || cachedUint16ArrayMemory0.byteLength === 0) {
        cachedUint16ArrayMemory0 = new Uint16Array(wasm.memory.buffer);
    }
    return cachedUint16ArrayMemory0;
}

let cachedUint32ArrayMemory0 = null;
function getUint32ArrayMemory0() {
    if (cachedUint32ArrayMemory0 === null || cachedUint32ArrayMemory0.byteLength === 0) {
        cachedUint32ArrayMemory0 = new Uint32Array(wasm.memory.buffer);
    }
    return cachedUint32ArrayMemory0;
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function handleError(f, args) {
    try {
        return f.apply(this, args);
    } catch (e) {
        const idx = addToExternrefTable0(e);
        wasm.__wbindgen_exn_store(idx);
    }
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function passArray32ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 4, 4) >>> 0;
    getUint32ArrayMemory0().set(arg, ptr / 4);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArrayF32ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 4, 4) >>> 0;
    getFloat32ArrayMemory0().set(arg, ptr / 4);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(ptr, len) {
    numBytesDecoded += len;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
        cachedTextDecoder.decode();
        numBytesDecoded = len;
    }
    return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedFloat32ArrayMemory0 = null;
    cachedFloat64ArrayMemory0 = null;
    cachedUint16ArrayMemory0 = null;
    cachedUint32ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;


    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('nahtani_runtime_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
