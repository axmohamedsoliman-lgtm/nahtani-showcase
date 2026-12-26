import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import initWasm, { NahtaniEngine } from '../../runtime-rs/pkg/nahtani_runtime.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const recipePath = path.join(here, 'aster-vale.json');
const outputPath = path.join(here, 'aster-vale.naht');
const runtimePath = path.resolve(here, '../../runtime-rs/pkg/nahtani_runtime_bg.wasm');

class WebGLUniformLocation {}
class WebGLProgram {}
class WebGLShader {}
class WebGLBuffer {}
class WebGLVertexArrayObject {}
class WebGLTexture {}

for (const [name, value] of Object.entries({
  WebGLUniformLocation,
  WebGLProgram,
  WebGLShader,
  WebGLBuffer,
  WebGLVertexArrayObject,
  WebGLTexture,
})) {
  globalThis[name] = value;
}

class WebGL2RenderingContext {
  getExtension() { return null; }
  getParameter() { return 0; }
  createShader() { return new WebGLShader(); }
  shaderSource() {}
  compileShader() {}
  getShaderParameter() { return true; }
  getShaderInfoLog() { return ''; }
  createProgram() { return new WebGLProgram(); }
  attachShader() {}
  linkProgram() {}
  getProgramParameter() { return true; }
  getProgramInfoLog() { return ''; }
  useProgram() {}
  createBuffer() { return new WebGLBuffer(); }
  bindBuffer() {}
  bufferData() {}
  createTexture() { return new WebGLTexture(); }
  bindTexture() {}
  texParameteri() {}
  texImage2D() {}
  texSubImage2D() {}
  activeTexture() {}
  deleteTexture() {}
  pixelStorei() {}
  getUniformLocation() { return new WebGLUniformLocation(); }
  getAttribLocation() { return 0; }
  createVertexArray() { return new WebGLVertexArrayObject(); }
  bindVertexArray() {}
  enableVertexAttribArray() {}
  vertexAttribPointer() {}
  blendFunc() {}
  blendFuncSeparate() {}
  blendEquation() {}
  blendEquationSeparate() {}
  enable() {}
  disable() {}
  viewport() {}
  clearColor() {}
  clear() {}
  drawArrays() {}
  drawElements() {}
  uniform1i() {}
  uniform1f() {}
  uniform2f() {}
  uniform4f() {}
  uniformMatrix3fv() {}
  uniformMatrix4fv() {}
}

const mockGl = new WebGL2RenderingContext();
globalThis.WebGL2RenderingContext = WebGL2RenderingContext;
globalThis.HTMLCanvasElement = class HTMLCanvasElement {
  getContext(type) {
    return type === 'webgl2' ? mockGl : null;
  }
};

const NODE_TYPES = {
  RoundedSegment: 0,
  Segment: 1,
  Trapezoid: 2,
  Ellipse: 3,
  Triangle: 4,
  Circle: 5,
  FilledCircle: 6,
};
const GRADIENT_MODES = { Normal: 0, Multiply: 1, Screen: 2, Radial: 3 };
const FLAG_USE_GRADIENT = 1;
const FLAG_USE_OUTLINE = 3;
const PROP_OUTLINE_THICKNESS = 6;
const PROP_DRAW_ORDER = 9;
const TRANSFORM_STRIDE = 7;

function fail(message) {
  throw new Error(`[Aster Vale builder] ${message}`);
}

function parseColor(value, label) {
  if (!/^#[0-9a-f]{6}$/i.test(value)) {
    fail(`${label} must be a six-digit hex color, received ${JSON.stringify(value)}.`);
  }
  return [
    Number.parseInt(value.slice(1, 3), 16),
    Number.parseInt(value.slice(3, 5), 16),
    Number.parseInt(value.slice(5, 7), 16),
    255,
  ];
}

function validateRecipe(recipe) {
  if (recipe.schema !== 'nahtani-character-recipe' || recipe.schemaVersion !== 1) {
    fail('Unsupported character recipe schema.');
  }
  if (!recipe.name?.trim() || !Array.isArray(recipe.bones) || recipe.bones.length === 0) {
    fail('Recipe must include a name and at least one bone.');
  }

  const ids = new Set();
  for (const [index, bone] of recipe.bones.entries()) {
    if (!bone.id || ids.has(bone.id)) fail(`Bone ${index} has a missing or duplicate id.`);
    if (bone.parent !== 'root' && !ids.has(bone.parent)) {
      fail(`Bone "${bone.id}" must follow its parent "${bone.parent}" in the recipe.`);
    }
    if (!(bone.type in NODE_TYPES)) fail(`Bone "${bone.id}" uses unsupported type "${bone.type}".`);
    if (!Number.isFinite(bone.length) || bone.length < 0
      || !Number.isFinite(bone.angleRad) || !Number.isFinite(bone.thickness) || bone.thickness < 0) {
      fail(`Bone "${bone.id}" has invalid geometry values.`);
    }
    parseColor(bone.color, `Bone "${bone.id}" color`);
    if (bone.gradient) parseColor(bone.gradient, `Bone "${bone.id}" gradient`);
    ids.add(bone.id);
  }

  for (const gizmo of recipe.physicsGizmos ?? []) {
    if (!ids.has(gizmo.bone)) fail(`Physics gizmo "${gizmo.id}" references missing bone "${gizmo.bone}".`);
    if (!(gizmo.from >= 0 && gizmo.from < gizmo.to && gizmo.to <= 1)) {
      fail(`Physics gizmo "${gizmo.id}" needs 0 <= from < to <= 1.`);
    }
  }
}

function getTransformsByBoneId(engine, boneIds) {
  const transforms = engine.get_all_transforms();
  if (!transforms || transforms.length % TRANSFORM_STRIDE !== 0) {
    fail('The runtime returned an invalid transform array.');
  }
  const needed = new Set(boneIds);
  const result = new Map();
  for (let i = 0; i < transforms.length; i += TRANSFORM_STRIDE) {
    const id = transforms[i] >>> 0;
    if (needed.has(id)) {
      result.set(id, {
        startX: transforms[i + 1],
        startY: transforms[i + 2],
        endX: transforms[i + 3],
        endY: transforms[i + 4],
      });
    }
  }
  return result;
}

function pointAlong(transform, t) {
  return {
    x: transform.startX + (transform.endX - transform.startX) * t,
    y: transform.startY + (transform.endY - transform.startY) * t,
  };
}

function addRecipe(engine, recipe) {
  engine.editor_clear();
  engine.set_root_position(recipe.root.x, recipe.root.y);
  engine.set_base_color(...parseColor(recipe.palette.skin, 'Base skin color'));

  const ids = new Map();
  const noodleIds = [];

  for (const bone of recipe.bones) {
    const color = parseColor(bone.color, `Bone "${bone.id}" color`);
    const parentId = bone.parent === 'root' ? 0 : ids.get(bone.parent);
    if (parentId === undefined) fail(`Parent "${bone.parent}" is missing for bone "${bone.id}".`);

    const id = engine.editor_add_bone(
      parentId,
      bone.length,
      bone.angleRad,
      bone.thickness,
      ...color,
      NODE_TYPES[bone.type],
    );
    if (!Number.isInteger(id) || id < 1) fail(`Runtime did not create bone "${bone.id}".`);

    ids.set(bone.id, id);
    engine.editor_set_bone_source_id(id, bone.id);
    engine.editor_set_bone_label(id, bone.label);
    engine.editor_set_property_f32(id, PROP_DRAW_ORDER, bone.drawOrder ?? 0);
    engine.editor_set_flag(id, FLAG_USE_OUTLINE, true);
    engine.editor_set_outline_color(id, ...parseColor(recipe.palette.outline, 'Outline color'));
    engine.editor_set_property_f32(id, PROP_OUTLINE_THICKNESS, 2.2);

    if (bone.gradient) {
      engine.editor_set_flag(id, FLAG_USE_GRADIENT, true);
      engine.editor_set_gradient_color(id, ...parseColor(bone.gradient, `Bone "${bone.id}" gradient`));
      engine.editor_set_gradient_mode(id, GRADIENT_MODES.Radial);
    }
    if (bone.physics) {
      if (bone.physics.mode !== 'noodle') fail(`Bone "${bone.id}" has unsupported physics mode.`);
      engine.editor_set_noodle_physics(
        id,
        true,
        bone.physics.gravitySag,
        bone.physics.useDrawnGravity,
        null,
        bone.physics.mode,
      );
      noodleIds.push(id);
    }
  }

  for (const fill of recipe.polyfills ?? []) {
    const anchorId = ids.get(fill.anchor);
    const attachedIds = fill.attached.map((name) => ids.get(name));
    if (anchorId === undefined || attachedIds.some((id) => id === undefined)) {
      fail(`Polyfill "${fill.id}" references a missing bone.`);
    }
    engine.editor_add_polyfill(
      anchorId,
      new Uint32Array(attachedIds),
      ...parseColor(fill.color, `Polyfill "${fill.id}" color`),
      fill.useColor ?? true,
    );
  }

  const gizmos = recipe.physicsGizmos ?? [];
  const transformsByBoneId = getTransformsByBoneId(engine, gizmos.map((gizmo) => ids.get(gizmo.bone)));
  for (const gizmo of gizmos) {
    const targetId = ids.get(gizmo.bone);
    const transform = transformsByBoneId.get(targetId);
    if (!transform) fail(`Runtime has no transform for physics bone "${gizmo.bone}".`);
    const start = pointAlong(transform, gizmo.from);
    const end = pointAlong(transform, gizmo.to);
    const index = engine.editor_add_physical_gizmo(
      start.x,
      -start.y,
      end.x,
      -end.y,
      gizmo.influence,
      gizmo.coneRatio,
      gizmo.stiffness,
      gizmo.damping,
      gizmo.maxDeform,
      gizmo.mode,
      Uint32Array.of(targetId),
    );
    if (!Number.isInteger(index)) fail(`Runtime rejected physics gizmo "${gizmo.id}".`);
  }

  return { ids, noodleIds, gizmoCount: gizmos.length };
}

function verifyRoundTrip(engine, bytes, recipe, ids, noodleIds, gizmoCount) {
  if (!(bytes instanceof Uint8Array) || bytes.length === 0) fail('Runtime exported an empty binary.');
  if (!engine.editor_load_binary(bytes)) fail('The current runtime rejected its own exported .naht file.');
  if (engine.get_character_name() !== recipe.name) fail('Character name did not survive the binary round trip.');
  if (engine.get_bone_count() !== recipe.bones.length + 1) fail('Bone count changed during the binary round trip.');

  for (const id of noodleIds) {
    if (!engine.editor_has_noodle_physics(id)) fail(`Noodle physics did not survive for bone id ${id}.`);
  }

  const packet = engine.editor_get_physical_gizmos_packet();
  let cursor = 0;
  let restoredGizmos = 0;
  while (cursor + 12 <= packet.length) {
    const targets = packet[cursor + 11] >>> 0;
    if (cursor + 12 + targets > packet.length) fail('The runtime returned a truncated physics gizmo packet.');
    cursor += 12 + targets;
    restoredGizmos++;
  }
  if (cursor !== packet.length || restoredGizmos !== gizmoCount) {
    fail(`Expected ${gizmoCount} restored soft-body gizmos, found ${restoredGizmos}.`);
  }

  const transforms = engine.get_all_transforms();
  if (!transforms || transforms.length / TRANSFORM_STRIDE !== engine.get_bone_count()) {
    fail('Runtime transform count does not match the imported skeleton.');
  }
  for (const bone of recipe.bones) {
    if (engine.editor_get_bone_label(ids.get(bone.id)) !== bone.label) {
      fail(`Bone label did not survive for "${bone.id}".`);
    }
  }

  return { boneCount: engine.get_bone_count(), noodleCount: noodleIds.length, gizmoCount: restoredGizmos };
}

async function main() {
  const recipe = JSON.parse(readFileSync(recipePath, 'utf8'));
  validateRecipe(recipe);
  await initWasm({ module_or_path: readFileSync(runtimePath) });

  const engine = new NahtaniEngine(new globalThis.HTMLCanvasElement());
  try {
    const { ids, noodleIds, gizmoCount } = addRecipe(engine, recipe);
    const bytes = engine.export_binary(recipe.name);
    const validated = verifyRoundTrip(engine, bytes, recipe, ids, noodleIds, gizmoCount);
    writeFileSync(outputPath, Buffer.from(bytes));
    console.log(JSON.stringify({
      file: path.basename(outputPath),
      bytes: bytes.length,
      character: recipe.name,
      ...validated,
    }, null, 2));
  } finally {
    engine.free();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
