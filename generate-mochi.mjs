import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  compileCharacterJsonToNaht,
  compileAnimationJsonToNahta,
} from '../tools/authoring/authoring-api.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const refPath = path.resolve(here, '../tools/authoring/mochi_ref.json');

function topologicalSortBones(bones) {
  const byId = new Map(bones.map((b) => [b.id, b]));
  const visited = new Set();
  const ordered = [];

  function visit(b) {
    if (!b || visited.has(b.id)) return;
    if (b.parentId && b.parentId !== 0) {
      visit(byId.get(b.parentId));
    }
    visited.add(b.id);
    ordered.push(b);
  }

  for (const b of bones) visit(b);
  return ordered;
}

function buildMochiAiRecipe(ref) {
  const ordered = topologicalSortBones(ref.bones);
  const idMap = new Map([[0, 'root']]);
  for (const b of ordered) {
    idMap.set(b.id, b.label || `bone_${b.id}`);
  }

  const bones = ordered.map((b) => {
    const out = {
      id: idMap.get(b.id),
      label: b.label || `bone_${b.id}`,
      parent: idMap.get(b.parentId ?? 0) || 'root',
      type: b.type,
      length: b.length,
      angleDeg: b.localAngleDeg,
      thickness: b.thickness,
      color: b.color,
      useSegmentColor: b.useSegmentColor,
      useOutline: b.useOutline,
      outlineColor: b.outlineColor,
      outlineThickness: b.outlineThickness,
      immuneToOutline: b.immuneToOutline,
      isStatic: b.isStatic,
      isFlexible: b.isFlexible,
      drawOrder: b.drawOrder,
      opacity: b.opacity,
    };
    if (b.curve && Math.abs(b.curve) > 1e-4) out.curve = b.curve;
    if (b.type === 'Trapezoid') {
      out.trapStart = b.trapStart;
      out.trapEnd = b.trapEnd;
    }
    if (b.useGradient) {
      out.gradientColor = b.gradientColor;
      out.gradientMode = b.gradientMode;
      out.reverseGradient = b.reverseGradient;
    }
    if (b.noodlePhysics) {
      out.noodle = {
        enabled: true,
        gravitySag: 0.45,
        useDrawnGravity: true,
        mode: 'noodle',
      };
    }
    return out;
  });

  return {
    name: 'Mochi AI',
    root: ref.root,
    bones,
  };
}

function buildAnimationsRecipe() {
  const ARM_R = 'b_1a2c8231aac_35';
  const ARM_L = 'b_1a2c8266ce0_40';
  const LEG_R = 'b_1a2c356f17f_12';
  const LEG_L = 'b_1a2c35a14a2_17';
  const HEAD = 'b_1a2c816f5c4_24';
  const FACE = 'b_1a2c830c5c4_55';

  return {
    role: 'default',
    clips: [
      {
        id: 'hi',
        name: 'hi',
        durationMs: 2200,
        fps: 60,
        loop: false,
        smoothLoop: false,
        physicsEnabled: true,
        keyframes: [
          {
            timeMs: 0,
            bones: {
              [ARM_R]: { deltaRotation: 0 },
              [ARM_L]: { deltaRotation: 0 },
              [HEAD]: { deltaRotation: 0 },
              [FACE]: { lengthScale: 1.0 },
              [LEG_R]: { deltaRotation: 0 },
              [LEG_L]: { deltaRotation: 0 },
            },
          },
          {
            timeMs: 360,
            bones: {
              [ARM_R]: { deltaRotation: 48 },
              [ARM_L]: { deltaRotation: 10 },
              [HEAD]: { deltaRotation: -6 },
              [FACE]: { lengthScale: 0.85 },
              [LEG_R]: { deltaRotation: -3 },
              [LEG_L]: { deltaRotation: 3 },
            },
          },
          {
            timeMs: 680,
            bones: {
              [ARM_R]: { deltaRotation: 66 },
              [ARM_L]: { deltaRotation: 12 },
              [HEAD]: { deltaRotation: -8 },
              [FACE]: { lengthScale: 0.78 },
            },
          },
          {
            timeMs: 1000,
            bones: {
              [ARM_R]: { deltaRotation: 36 },
              [ARM_L]: { deltaRotation: 8 },
              [HEAD]: { deltaRotation: -5 },
              [FACE]: { lengthScale: 0.82 },
            },
          },
          {
            timeMs: 1320,
            bones: {
              [ARM_R]: { deltaRotation: 64 },
              [ARM_L]: { deltaRotation: 11 },
              [HEAD]: { deltaRotation: -7 },
              [FACE]: { lengthScale: 0.8 },
            },
          },
          {
            timeMs: 1640,
            bones: {
              [ARM_R]: { deltaRotation: 42 },
              [ARM_L]: { deltaRotation: 6 },
              [HEAD]: { deltaRotation: -4 },
              [FACE]: { lengthScale: 0.92 },
            },
          },
          {
            timeMs: 2200,
            bones: {
              [ARM_R]: { deltaRotation: 0 },
              [ARM_L]: { deltaRotation: 0 },
              [HEAD]: { deltaRotation: 0 },
              [FACE]: { lengthScale: 1.0 },
              [LEG_R]: { deltaRotation: 0 },
              [LEG_L]: { deltaRotation: 0 },
            },
          },
        ],
      },
      {
        id: 'idle',
        name: 'idle',
        durationMs: 2600,
        fps: 60,
        loop: true,
        smoothLoop: true,
        physicsEnabled: true,
        keyframes: [
          {
            timeMs: 0,
            bones: {
              [ARM_R]: { deltaRotation: -3 },
              [ARM_L]: { deltaRotation: 3 },
              [HEAD]: { deltaRotation: -2.5 },
              [FACE]: { lengthScale: 1.0 },
              [LEG_R]: { deltaRotation: -1.5 },
              [LEG_L]: { deltaRotation: 1.5 },
            },
          },
          {
            timeMs: 650,
            bones: {
              [ARM_R]: { deltaRotation: 4 },
              [ARM_L]: { deltaRotation: -4 },
              [HEAD]: { deltaRotation: 1.5 },
              [FACE]: { lengthScale: 1.0 },
            },
          },
          {
            timeMs: 1250,
            bones: {
              [ARM_R]: { deltaRotation: 6 },
              [ARM_L]: { deltaRotation: -6 },
              [HEAD]: { deltaRotation: 2.8 },
              [FACE]: { lengthScale: 0.96 },
              [LEG_R]: { deltaRotation: 1.5 },
              [LEG_L]: { deltaRotation: -1.5 },
            },
          },
          {
            timeMs: 1400,
            bones: {
              [FACE]: { lengthScale: 0.12 },
            },
          },
          {
            timeMs: 1560,
            bones: {
              [FACE]: { lengthScale: 1.0 },
            },
          },
          {
            timeMs: 2050,
            bones: {
              [ARM_R]: { deltaRotation: -1 },
              [ARM_L]: { deltaRotation: 1 },
              [HEAD]: { deltaRotation: -1.5 },
              [FACE]: { lengthScale: 1.0 },
            },
          },
          {
            timeMs: 2600,
            bones: {
              [ARM_R]: { deltaRotation: -3 },
              [ARM_L]: { deltaRotation: 3 },
              [HEAD]: { deltaRotation: -2.5 },
              [FACE]: { lengthScale: 1.0 },
              [LEG_R]: { deltaRotation: -1.5 },
              [LEG_L]: { deltaRotation: 1.5 },
            },
          },
        ],
      },
    ],
  };
}

async function main() {
  const ref = JSON.parse(readFileSync(refPath, 'utf8'));
  const mochiAiRecipe = buildMochiAiRecipe(ref);
  writeFileSync(path.join(here, 'mochi-ai.json'), JSON.stringify(mochiAiRecipe, null, 2));

  const { bytes: charBytes, report: charReport } = await compileCharacterJsonToNaht(mochiAiRecipe);
  writeFileSync(path.join(here, 'mochi-ai.naht'), Buffer.from(charBytes));

  const mochiBytes = readFileSync(path.join(here, 'mochi.naht'));
  const animRecipe = buildAnimationsRecipe();
  writeFileSync(path.join(here, 'mochi-animations.json'), JSON.stringify(animRecipe, null, 2));

  const { bytes: animBytes, report: animReport } = await compileAnimationJsonToNahta(animRecipe, mochiBytes);
  writeFileSync(path.join(here, 'mochi.nahta'), Buffer.from(animBytes));

  console.log(JSON.stringify({ charReport, animReport }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
