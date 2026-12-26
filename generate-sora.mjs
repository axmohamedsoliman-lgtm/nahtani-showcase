import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  compileCharacterJsonToNaht,
  compileAnimationJsonToNahta,
} from '../tools/authoring/authoring-api.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));

const PALETTE = {
  outline: '#1B1324',
  skin: '#FDE4E6',
  skinShadow: '#F5C4CF',
  hair: '#FFE7F7',
  hairShade: '#F5C8E3',
  hairDark: '#E3A4C8',
  suitDark: '#262038',
  suitWhite: '#FBF9FF',
  accentPink: '#FF5C9E',
  eyeTop: '#4B2A6B',
  eyeBot: '#D87AC8',
  eyeDark: '#191124',
};

function buildCharacterRecipe() {
  const bones = [
    // ── Core Structural Spine ────────────────────────────────────────────────
    { id: 'pelvis', label: 'Pelvis', parent: 'root', type: 'Segment', end: [0, 12], thickness: 0, useOutline: false, drawOrder: 20 },
    { id: 'waist', label: 'Waist', parent: 'pelvis', type: 'Segment', end: [0, 68], thickness: 0, useOutline: false, drawOrder: 21 },
    { id: 'chest', label: 'Chest', parent: 'waist', type: 'Segment', end: [0, 134], thickness: 0, useOutline: false, drawOrder: 22 },

    // ── Neck (smooth tapered RoundedSegment) ─────────────────────────────────
    { id: 'neck_anchor', label: 'NeckAnchor', parent: 'chest', type: 'Segment', end: [0, 130], thickness: 0, useOutline: false, isStatic: true, drawOrder: 23 },
    { id: 'neck', label: 'Neck', parent: 'neck_anchor', type: 'RoundedSegment', end: [0, 166], thickness: 18, color: PALETTE.skin, gradientColor: PALETTE.skinShadow, useOutline: true, outlineThickness: 2.0, drawOrder: 24 },
    { id: 'head', label: 'Head', parent: 'neck', type: 'Segment', end: [0, 212], thickness: 0, useOutline: false, drawOrder: 50 },

    // ── Left Leg (clean knee transition + sock) ─────────────────────────────
    { id: 'hip_l', label: 'Hip_L', parent: 'pelvis', type: 'Segment', end: [-17, 14], thickness: 0, isStatic: true, useOutline: false, drawOrder: 12 },
    { id: 'thigh_l', label: 'Thigh_L', parent: 'hip_l', type: 'RoundedSegment', end: [-24, -112], thickness: 33, curve: -3, color: PALETTE.skin, gradientColor: PALETTE.skinShadow, useOutline: true, outlineThickness: 2.2, drawOrder: 13 },
    { id: 'calf_l', label: 'Calf_L', parent: 'thigh_l', type: 'RoundedSegment', end: [-23, -228], thickness: 24, curve: 2, color: PALETTE.skin, useOutline: false, drawOrder: 14 },
    { id: 'sock_l_a', label: 'SockAnchor_L', parent: 'calf_l', type: 'Segment', end: [-24, -142], thickness: 0, useOutline: false, isStatic: true, drawOrder: 15 },
    { id: 'sock_l', label: 'Sock_L', parent: 'sock_l_a', type: 'RoundedSegment', end: [-23, -228], thickness: 23, color: PALETTE.suitDark, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 15 },
    { id: 'foot_l', label: 'Foot_L', parent: 'calf_l', type: 'RoundedSegment', end: [-32, -246], thickness: 14, color: PALETTE.suitDark, useOutline: false, drawOrder: 16 },

    // ── Right Leg (clean knee transition + sock) ────────────────────────────
    { id: 'hip_r', label: 'Hip_R', parent: 'pelvis', type: 'Segment', end: [17, 14], thickness: 0, isStatic: true, useOutline: false, drawOrder: 12 },
    { id: 'thigh_r', label: 'Thigh_R', parent: 'hip_r', type: 'RoundedSegment', end: [24, -112], thickness: 33, curve: 3, color: PALETTE.skin, gradientColor: PALETTE.skinShadow, useOutline: true, outlineThickness: 2.2, drawOrder: 13 },
    { id: 'calf_r', label: 'Calf_R', parent: 'thigh_r', type: 'RoundedSegment', end: [23, -228], thickness: 24, curve: -2, color: PALETTE.skin, useOutline: false, drawOrder: 14 },
    { id: 'sock_r_a', label: 'SockAnchor_R', parent: 'calf_r', type: 'Segment', end: [24, -142], thickness: 0, useOutline: false, isStatic: true, drawOrder: 15 },
    { id: 'sock_r', label: 'Sock_R', parent: 'sock_r_a', type: 'RoundedSegment', end: [23, -228], thickness: 23, color: PALETTE.suitDark, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 15 },
    { id: 'foot_r', label: 'Foot_R', parent: 'calf_r', type: 'RoundedSegment', end: [32, -246], thickness: 14, color: PALETTE.suitDark, useOutline: false, drawOrder: 16 },

    // ── Torso / Bodysuit (Closed Hourglass Contour Loop + Polyfill!) ─────────
    { id: 'torso_group', label: 'TorsoGroup', parent: 'pelvis', type: 'Segment', end: [0, 4], thickness: 0, useOutline: true, outlineThickness: 2.2, isStatic: true, drawOrder: 26 },
    // Bust & Hip soft-body anchors (clearly visible bounce during motion/drag)
    { id: 'bust_l_a', label: 'BustAnchor_L', parent: 'chest', type: 'Segment', end: [-12, 104], thickness: 0, useOutline: false, isStatic: true, drawOrder: 29 },
    { id: 'bust_l', label: 'Bust_L', parent: 'bust_l_a', type: 'Ellipse', end: [-12, 114], thickness: 22, color: '#FFFFFF', gradientColor: '#DFD2EE', gradientMode: 'Radial', opacity: 0.78, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 29 },
    { id: 'bust_r_a', label: 'BustAnchor_R', parent: 'chest', type: 'Segment', end: [12, 104], thickness: 0, useOutline: false, isStatic: true, drawOrder: 29 },
    { id: 'bust_r', label: 'Bust_R', parent: 'bust_r_a', type: 'Ellipse', end: [12, 114], thickness: 22, color: '#FFFFFF', gradientColor: '#DFD2EE', gradientMode: 'Radial', opacity: 0.78, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 29 },
    { id: 'booty_l_a', label: 'BootyAnchor_L', parent: 'pelvis', type: 'Segment', end: [-16, 14], thickness: 0, useOutline: false, isStatic: true, drawOrder: 27 },
    { id: 'booty_l', label: 'Booty_L', parent: 'booty_l_a', type: 'RoundedSegment', end: [-16, 20], thickness: 22, color: PALETTE.suitDark, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 27 },
    { id: 'booty_r_a', label: 'BootyAnchor_R', parent: 'pelvis', type: 'Segment', end: [16, 14], thickness: 0, useOutline: false, isStatic: true, drawOrder: 27 },
    { id: 'booty_r', label: 'Booty_R', parent: 'booty_r_a', type: 'RoundedSegment', end: [16, 20], thickness: 22, color: PALETTE.suitDark, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 27 },

    // ── Left Arm (natural relaxed A-pose) ────────────────────────────────────
    { id: 'shoulder_l', label: 'Shoulder_L', parent: 'chest', type: 'Segment', end: [-30, 126], thickness: 0, isStatic: true, useOutline: false, drawOrder: 18 },
    { id: 'upper_arm_l', label: 'UpperArm_L', parent: 'shoulder_l', type: 'RoundedSegment', end: [-52, 66], thickness: 17, color: PALETTE.skin, useOutline: true, outlineThickness: 2.0, drawOrder: 19 },
    { id: 'forearm_l', label: 'Forearm_L', parent: 'upper_arm_l', type: 'RoundedSegment', end: [-64, 6], thickness: 13, color: PALETTE.skin, useOutline: false, drawOrder: 20 },
    { id: 'cuff_l_a', label: 'CuffAnchor_L', parent: 'forearm_l', type: 'Segment', end: [-63, 12], thickness: 0, useOutline: false, isStatic: true, drawOrder: 21 },
    { id: 'cuff_l', label: 'Cuff_L', parent: 'cuff_l_a', type: 'RoundedSegment', end: [-64, 5], thickness: 14, color: PALETTE.accentPink, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 21 },
    { id: 'hand_l', label: 'Hand_L', parent: 'forearm_l', type: 'RoundedSegment', end: [-66, -10], thickness: 12, color: PALETTE.skin, useOutline: false, drawOrder: 22 },

    // ── Right Arm (waving arm — in front of face/hair so wave never clips behind head) ─
    { id: 'shoulder_r', label: 'Shoulder_R', parent: 'chest', type: 'Segment', end: [30, 126], thickness: 0, isStatic: true, useOutline: false, drawOrder: 79 },
    { id: 'upper_arm_r', label: 'UpperArm_R', parent: 'shoulder_r', type: 'RoundedSegment', end: [52, 66], thickness: 17, color: PALETTE.skin, useOutline: true, outlineThickness: 2.0, drawOrder: 80 },
    { id: 'forearm_r', label: 'Forearm_R', parent: 'upper_arm_r', type: 'RoundedSegment', end: [64, 6], thickness: 13, color: PALETTE.skin, useOutline: false, drawOrder: 81 },
    { id: 'cuff_r_a', label: 'CuffAnchor_R', parent: 'forearm_r', type: 'Segment', end: [63, 12], thickness: 0, useOutline: false, isStatic: true, drawOrder: 82 },
    { id: 'cuff_r', label: 'Cuff_R', parent: 'cuff_r_a', type: 'RoundedSegment', end: [64, 5], thickness: 14, color: PALETTE.accentPink, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 82 },
    { id: 'hand_r', label: 'Hand_R', parent: 'forearm_r', type: 'RoundedSegment', end: [66, -10], thickness: 12, color: PALETTE.skin, useOutline: false, drawOrder: 83 },

    // ── Anime Head Group (Closed Jawline Loop + Polyfill — NO bald circle!) ───
    { id: 'head_group', label: 'HeadGroup', parent: 'head', type: 'Segment', end: [0, 248], thickness: 0, useOutline: true, outlineThickness: 2.0, isStatic: true, drawOrder: 51 },

    // ── Facial Details (immuneToOutline) ─────────────────────────────────────
    { id: 'blush_l_a', label: 'BlushAnchor_L', parent: 'head', type: 'Segment', end: [-30, 183], thickness: 0, useOutline: false, isStatic: true, drawOrder: 55 },
    { id: 'blush_l', label: 'Blush_L', parent: 'blush_l_a', type: 'Ellipse', end: [-20, 183], thickness: 7, color: '#FF8FB3', opacity: 0.48, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 55 },
    { id: 'blush_r_a', label: 'BlushAnchor_R', parent: 'head', type: 'Segment', end: [20, 183], thickness: 0, useOutline: false, isStatic: true, drawOrder: 55 },
    { id: 'blush_r', label: 'Blush_R', parent: 'blush_r_a', type: 'Ellipse', end: [30, 183], thickness: 7, color: '#FF8FB3', opacity: 0.48, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 55 },

    { id: 'nose_a', label: 'NoseAnchor', parent: 'head', type: 'Segment', end: [0, 182], thickness: 0, useOutline: false, isStatic: true, drawOrder: 56 },
    { id: 'nose', label: 'Nose', parent: 'nose_a', type: 'FilledCircle', end: [0, 183], thickness: 1.8, color: '#D47B8E', immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 56 },

    { id: 'mouth_a', label: 'MouthAnchor', parent: 'head', type: 'Segment', end: [-4, 171], thickness: 0, useOutline: false, isStatic: true, drawOrder: 56 },
    { id: 'mouth', label: 'Mouth', parent: 'mouth_a', type: 'RoundedSegment', end: [4, 171], thickness: 2.2, curve: -2.6, color: '#BA4B6B', immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 56 },

    // Left Eye (almond anime eye)
    { id: 'eye_l_a', label: 'EyeL_Anchor', parent: 'head', type: 'Segment', end: [-19, 193], thickness: 0, useOutline: false, isStatic: true, drawOrder: 57 },
    { id: 'eye_l_sclera', label: 'EyeL_Sclera', parent: 'eye_l_a', type: 'Ellipse', end: [-19, 208], thickness: 21, color: '#FFFFFF', immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 58 },
    { id: 'eye_l_iris_a', label: 'EyeL_IrisAnchor', parent: 'head', type: 'Segment', end: [-18, 194], thickness: 0, useOutline: false, isStatic: true, drawOrder: 59 },
    { id: 'eye_l_iris', label: 'EyeL_Iris', parent: 'eye_l_iris_a', type: 'Ellipse', end: [-18, 207], thickness: 13.5, color: PALETTE.eyeTop, gradientColor: PALETTE.eyeBot, gradientMode: 'Radial', immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 59 },
    { id: 'eye_l_pupil_a', label: 'EyeL_PupilAnchor', parent: 'head', type: 'Segment', end: [-18, 200], thickness: 0, useOutline: false, isStatic: true, drawOrder: 60 },
    { id: 'eye_l_pupil', label: 'EyeL_Pupil', parent: 'eye_l_pupil_a', type: 'FilledCircle', end: [-18, 201], thickness: 6.5, color: PALETTE.eyeDark, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 60 },
    { id: 'eye_l_hi1_a', label: 'EyeL_Hi1Anchor', parent: 'head', type: 'Segment', end: [-21, 204], thickness: 0, useOutline: false, isStatic: true, drawOrder: 61 },
    { id: 'eye_l_hi1', label: 'EyeL_Hi1', parent: 'eye_l_hi1_a', type: 'FilledCircle', end: [-21, 205], thickness: 3.6, color: '#FFFFFF', immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 61 },
    { id: 'eye_l_hi2_a', label: 'EyeL_Hi2Anchor', parent: 'head', type: 'Segment', end: [-15, 197], thickness: 0, useOutline: false, isStatic: true, drawOrder: 61 },
    { id: 'eye_l_hi2', label: 'EyeL_Hi2', parent: 'eye_l_hi2_a', type: 'FilledCircle', end: [-15, 198], thickness: 2.0, color: '#FFFFFF', immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 61 },
    { id: 'eye_l_lash_a', label: 'EyeL_LashAnchor', parent: 'head', type: 'Segment', end: [-11, 206], thickness: 0, useOutline: false, isStatic: true, drawOrder: 62 },
    { id: 'eye_l_lash', label: 'EyeL_Lash', parent: 'eye_l_lash_a', type: 'RoundedSegment', end: [-29, 207], thickness: 2.8, curve: 2.5, color: PALETTE.outline, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 62 },

    // Right Eye
    { id: 'eye_r_a', label: 'EyeR_Anchor', parent: 'head', type: 'Segment', end: [19, 193], thickness: 0, useOutline: false, isStatic: true, drawOrder: 57 },
    { id: 'eye_r_sclera', label: 'EyeR_Sclera', parent: 'eye_r_a', type: 'Ellipse', end: [19, 208], thickness: 21, color: '#FFFFFF', immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 58 },
    { id: 'eye_r_iris_a', label: 'EyeR_IrisAnchor', parent: 'head', type: 'Segment', end: [18, 194], thickness: 0, useOutline: false, isStatic: true, drawOrder: 59 },
    { id: 'eye_r_iris', label: 'EyeR_Iris', parent: 'eye_r_iris_a', type: 'Ellipse', end: [18, 207], thickness: 13.5, color: PALETTE.eyeTop, gradientColor: PALETTE.eyeBot, gradientMode: 'Radial', immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 59 },
    { id: 'eye_r_pupil_a', label: 'EyeR_PupilAnchor', parent: 'head', type: 'Segment', end: [18, 200], thickness: 0, useOutline: false, isStatic: true, drawOrder: 60 },
    { id: 'eye_r_pupil', label: 'EyeR_Pupil', parent: 'eye_r_pupil_a', type: 'FilledCircle', end: [18, 201], thickness: 6.5, color: PALETTE.eyeDark, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 60 },
    { id: 'eye_r_hi1_a', label: 'EyeR_Hi1Anchor', parent: 'head', type: 'Segment', end: [15, 204], thickness: 0, useOutline: false, isStatic: true, drawOrder: 61 },
    { id: 'eye_r_hi1', label: 'EyeR_Hi1', parent: 'eye_r_hi1_a', type: 'FilledCircle', end: [15, 205], thickness: 3.6, color: '#FFFFFF', immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 61 },
    { id: 'eye_r_hi2_a', label: 'EyeR_Hi2Anchor', parent: 'head', type: 'Segment', end: [21, 197], thickness: 0, useOutline: false, isStatic: true, drawOrder: 61 },
    { id: 'eye_r_hi2', label: 'EyeR_Hi2', parent: 'eye_r_hi2_a', type: 'FilledCircle', end: [21, 198], thickness: 2.0, color: '#FFFFFF', immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 61 },
    { id: 'eye_r_lash_a', label: 'EyeR_LashAnchor', parent: 'head', type: 'Segment', end: [11, 206], thickness: 0, useOutline: false, isStatic: true, drawOrder: 62 },
    { id: 'eye_r_lash', label: 'EyeR_Lash', parent: 'eye_r_lash_a', type: 'RoundedSegment', end: [29, 207], thickness: 2.8, curve: -2.5, color: PALETTE.outline, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 62 },

    // ── Unified Front Hair Group (Tapered Curved Bangs + Crown Loop + Polyfill) ──
    { id: 'hair_front_group', label: 'HairFrontGroup', parent: 'head', type: 'Segment', end: [0, 260], thickness: 0, useOutline: true, outlineThickness: 2.1, isStatic: true, drawOrder: 70 },
    // Sharp anime bang tips (Triangle + curved Trapezoid locks)
    { id: 'bang_c', label: 'Bang_Center', parent: 'hair_front_group', type: 'Triangle', end: [-1, 210], thickness: 18, color: PALETTE.hair, gradientColor: PALETTE.hairShade, useOutline: false, isStatic: true, drawOrder: 71 },
    { id: 'bang_l_a', label: 'BangL_Anchor', parent: 'hair_front_group', type: 'Segment', end: [-22, 250], thickness: 0, useOutline: false, isStatic: true, drawOrder: 71 },
    { id: 'bang_l', label: 'Bang_L', parent: 'bang_l_a', type: 'Triangle', end: [-35, 206], thickness: 24, curve: 4, color: PALETTE.hair, gradientColor: PALETTE.hairShade, useOutline: false, isStatic: true, drawOrder: 71 },
    { id: 'bang_r_a', label: 'BangR_Anchor', parent: 'hair_front_group', type: 'Segment', end: [22, 250], thickness: 0, useOutline: false, isStatic: true, drawOrder: 71 },
    { id: 'bang_r', label: 'Bang_R', parent: 'bang_r_a', type: 'Triangle', end: [35, 206], thickness: 24, curve: -4, color: PALETTE.hair, gradientColor: PALETTE.hairShade, useOutline: false, isStatic: true, drawOrder: 71 },

    // Cute Hair Clip
    { id: 'clip_a', label: 'ClipAnchor', parent: 'hair_front_group', type: 'Segment', end: [-12, 240], thickness: 0, useOutline: false, isStatic: true, drawOrder: 75 },
    { id: 'clip_1', label: 'HairClip_1', parent: 'clip_a', type: 'RoundedSegment', end: [0, 250], thickness: 4.5, color: PALETTE.suitDark, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 75 },
    { id: 'clip_2_a', label: 'ClipAnchor2', parent: 'hair_front_group', type: 'Segment', end: [-12, 250], thickness: 0, useOutline: false, isStatic: true, drawOrder: 76 },
    { id: 'clip_2', label: 'HairClip_2', parent: 'clip_2_a', type: 'RoundedSegment', end: [0, 240], thickness: 4.5, color: PALETTE.accentPink, immuneToOutline: true, useOutline: false, isStatic: true, drawOrder: 76 },

    // ── Unified Back Hair Group ──────────────────────────────────────────────
    { id: 'hair_back_group', label: 'HairBackGroup', parent: 'head', type: 'Segment', end: [0, 224], thickness: 0, useOutline: true, outlineThickness: 2.2, isStatic: true, drawOrder: 2 },
  ];

  // Closed contour loops (nika-style: RoundedSegments + Polyfill!)
  const loops = [
    // 1. Anime Face Jawline Loop (tapered chin + cheeks, filled with Polyfill)
    {
      idPrefix: 'face_loop',
      label: 'FaceLoop',
      parent: 'head_group',
      type: 'RoundedSegment',
      thickness: 8,
      color: PALETTE.skin,
      useOutline: false,
      isStatic: true,
      drawOrder: 51,
      points: [
        [44, 214],
        [36, 178],
        [0, 160],
        [-36, 178],
        [-44, 214],
        [0, 248],
      ],
      closeLoop: true,
      polyfill: true,
      polyfillColor: PALETTE.skin,
    },
    // 2. Front Hair Crown Cap Loop (full rounded anime dome — NO pointy top!)
    {
      idPrefix: 'crown_loop',
      label: 'CrownLoop',
      parent: 'hair_front_group',
      type: 'RoundedSegment',
      thickness: 14,
      color: PALETTE.hair,
      useOutline: false,
      isStatic: true,
      drawOrder: 70,
      points: [
        [50, 240],
        [52, 212],
        [26, 224],
        [0, 228],
        [-26, 224],
        [-52, 212],
        [-50, 240],
        [-26, 260],
        [0, 266],
        [26, 260],
      ],
      closeLoop: true,
      polyfill: true,
      polyfillColor: PALETTE.hair,
    },
    // 3. Hourglass Swimsuit Torso Loop (sweetheart chest -> slim waist -> high-cut hip)
    {
      idPrefix: 'torso_loop',
      label: 'TorsoLoop',
      parent: 'torso_group',
      type: 'RoundedSegment',
      thickness: 10,
      color: PALETTE.suitDark,
      useOutline: false,
      isStatic: true,
      drawOrder: 27,
      points: [
        [28, 122],
        [21, 72],
        [32, 26],
        [0, 4],
        [-32, 26],
        [-21, 72],
        [-28, 122],
        [0, 118],
      ],
      closeLoop: true,
      polyfill: true,
      polyfillColor: PALETTE.suitDark,
    },
    // 4. White Inner Suit Panel (immuneToOutline so crisp anime two-tone suit)
    {
      idPrefix: 'suit_white_loop',
      label: 'SuitWhiteLoop',
      parent: 'torso_group',
      type: 'RoundedSegment',
      thickness: 6,
      color: PALETTE.suitWhite,
      useOutline: false,
      immuneToOutline: true,
      isStatic: true,
      drawOrder: 28,
      points: [
        [18, 118],
        [12, 72],
        [16, 30],
        [0, 12],
        [-16, 30],
        [-12, 72],
        [-18, 118],
        [0, 114],
      ],
      closeLoop: true,
      polyfill: true,
      polyfillColor: PALETTE.suitWhite,
    },
  ];

  // Static Noodle Hair Strands (all under hair_back_group / hair_front_group outlines)
  const addStaticNoodleHair = (idPrefix, parent, pts, tStart, tEnd, color, grad, drawOrder, sag, tipTriangle = true) => {
    let prev = parent;
    for (let i = 0; i < pts.length; i++) {
      const t = pts.length > 1 ? i / (pts.length - 1) : 0;
      const thick = tStart + (tEnd - tStart) * t;
      const isLast = i === pts.length - 1;
      const id = `${idPrefix}_${i}`;
      bones.push({
        id,
        label: id,
        parent: prev,
        type: isLast && tipTriangle ? 'Triangle' : 'RoundedSegment',
        end: pts[i],
        thickness: thick,
        color,
        gradientColor: grad,
        useOutline: false,
        isStatic: true,
        drawOrder,
        noodle: { enabled: true, gravitySag: sag, useDrawnGravity: true, mode: 'noodle' },
      });
      prev = id;
    }
  };

  // Fluffy layered back hair + sharp anime side locks
  addStaticNoodleHair('hair_back_c', 'hair_back_group', [[0, 182], [0, 142], [0, 98]], 88, 60, PALETTE.hairShade, PALETTE.hairDark, 3, 0.45, false);
  addStaticNoodleHair('hair_back_l', 'hair_back_group', [[-42, 190], [-60, 144], [-68, 96]], 42, 24, PALETTE.hair, PALETTE.hairShade, 4, 0.58, true);
  addStaticNoodleHair('hair_back_r', 'hair_back_group', [[42, 190], [60, 144], [68, 96]], 42, 24, PALETTE.hair, PALETTE.hairShade, 4, 0.58, true);
  addStaticNoodleHair('hair_side_l', 'hair_front_group', [[-46, 212], [-50, 174], [-42, 138]], 16, 12, PALETTE.hair, PALETTE.hairShade, 69, 0.42, true);
  addStaticNoodleHair('hair_side_r', 'hair_front_group', [[46, 212], [50, 174], [42, 138]], 16, 12, PALETTE.hair, PALETTE.hairShade, 69, 0.42, true);

  const physicalGizmos = [
    {
      id: 'chest_bounce',
      start: [0, 118],
      end: [0, 96],
      influence: 58,
      coneRatio: 0.72,
      stiffness: 110,
      damping: 4.5,
      maxDeform: 28,
      mode: 0,
      targets: ['bust_l', 'bust_r'],
    },
    {
      id: 'booty_bounce',
      start: [0, 22],
      end: [0, 0],
      influence: 56,
      coneRatio: 0.72,
      stiffness: 105,
      damping: 5.0,
      maxDeform: 26,
      mode: 0,
      targets: ['booty_l', 'booty_r'],
    },
  ];

  return {
    schema: 'nahtani-character-v2',
    name: 'Sora (Anime Physics Showcase)',
    root: { x: 0, y: 0 },
    baseColor: PALETTE.skin,
    outlineColor: PALETTE.outline,
    bones,
    loops,
    physicalGizmos,
  };
}

function buildAnimationRecipe() {
  return {
    schema: 'nahtani-animation-v1',
    role: 'default',
    clips: [
      {
        name: 'hi',
        durationMs: 2400,
        fps: 60,
        loop: false,
        smoothLoop: false,
        physicsEnabled: true,
        keyframes: [
          {
            timeMs: 0,
            bones: {
              pelvis: { deltaRotation: 0, x: 0, y: 0 },
              waist: { deltaRotation: 0 },
              chest: { deltaRotation: 0 },
              head: { deltaRotation: 0 },
              upper_arm_r: { deltaRotation: 0 },
              forearm_r: { deltaRotation: 0 },
              hand_r: { deltaRotation: 0 },
              upper_arm_l: { deltaRotation: 0 },
              forearm_l: { deltaRotation: 0 },
            },
          },
          {
            timeMs: 420,
            bones: {
              pelvis: { deltaRotation: -2, x: 0, y: 6 },
              waist: { deltaRotation: 3 },
              chest: { deltaRotation: 4 },
              head: { deltaRotation: -6 },
              upper_arm_r: { deltaRotation: 72 },
              forearm_r: { deltaRotation: 48 },
              hand_r: { deltaRotation: 14 },
              upper_arm_l: { deltaRotation: -4 },
              forearm_l: { deltaRotation: -8 },
            },
          },
          {
            timeMs: 820,
            bones: {
              pelvis: { deltaRotation: 2, x: 0, y: 2 },
              waist: { deltaRotation: -2 },
              chest: { deltaRotation: 3 },
              head: { deltaRotation: -8 },
              upper_arm_r: { deltaRotation: 78 },
              forearm_r: { deltaRotation: 20 },
              hand_r: { deltaRotation: -14 },
            },
          },
          {
            timeMs: 1220,
            bones: {
              pelvis: { deltaRotation: -2, x: 0, y: 5 },
              waist: { deltaRotation: 3 },
              chest: { deltaRotation: 4 },
              head: { deltaRotation: -6 },
              upper_arm_r: { deltaRotation: 72 },
              forearm_r: { deltaRotation: 50 },
              hand_r: { deltaRotation: 16 },
            },
          },
          {
            timeMs: 1620,
            bones: {
              pelvis: { deltaRotation: 1, x: 0, y: 1 },
              waist: { deltaRotation: -1 },
              chest: { deltaRotation: 2 },
              head: { deltaRotation: -4 },
              upper_arm_r: { deltaRotation: 76 },
              forearm_r: { deltaRotation: 22 },
              hand_r: { deltaRotation: -12 },
            },
          },
          {
            timeMs: 2400,
            bones: {
              pelvis: { deltaRotation: 0, x: 0, y: 0 },
              waist: { deltaRotation: 0 },
              chest: { deltaRotation: 0 },
              head: { deltaRotation: 0 },
              upper_arm_r: { deltaRotation: 0 },
              forearm_r: { deltaRotation: 0 },
              hand_r: { deltaRotation: 0 },
              upper_arm_l: { deltaRotation: 0 },
              forearm_l: { deltaRotation: 0 },
            },
          },
        ],
      },
      {
        name: 'idle',
        durationMs: 3000,
        fps: 60,
        loop: true,
        smoothLoop: true,
        physicsEnabled: true,
        keyframes: [
          {
            timeMs: 0,
            bones: {
              pelvis: { deltaRotation: 0, x: 0, y: 0 },
              waist: { deltaRotation: 0 },
              chest: { deltaRotation: 0 },
              head: { deltaRotation: 0 },
              upper_arm_l: { deltaRotation: 0 },
              forearm_l: { deltaRotation: -6 },
              upper_arm_r: { deltaRotation: 0 },
              forearm_r: { deltaRotation: 6 },
            },
          },
          {
            timeMs: 750,
            bones: {
              pelvis: { deltaRotation: 2.0, x: 0, y: 5 },
              waist: { deltaRotation: -2.0 },
              chest: { deltaRotation: 2.5 },
              head: { deltaRotation: -3.5 },
              upper_arm_l: { deltaRotation: -3 },
              forearm_l: { deltaRotation: -9 },
              upper_arm_r: { deltaRotation: 3 },
              forearm_r: { deltaRotation: 9 },
            },
          },
          {
            timeMs: 1500,
            bones: {
              pelvis: { deltaRotation: 0, x: 0, y: -2 },
              waist: { deltaRotation: 0 },
              chest: { deltaRotation: -1.5 },
              head: { deltaRotation: 2.0 },
              upper_arm_l: { deltaRotation: 2 },
              forearm_l: { deltaRotation: -4 },
              upper_arm_r: { deltaRotation: -2 },
              forearm_r: { deltaRotation: 4 },
            },
          },
          {
            timeMs: 2250,
            bones: {
              pelvis: { deltaRotation: -2.0, x: 0, y: 4 },
              waist: { deltaRotation: 2.0 },
              chest: { deltaRotation: 2.0 },
              head: { deltaRotation: 3.5 },
              upper_arm_l: { deltaRotation: 3 },
              forearm_l: { deltaRotation: -8 },
              upper_arm_r: { deltaRotation: -3 },
              forearm_r: { deltaRotation: 8 },
            },
          },
          {
            timeMs: 3000,
            bones: {
              pelvis: { deltaRotation: 0, x: 0, y: 0 },
              waist: { deltaRotation: 0 },
              chest: { deltaRotation: 0 },
              head: { deltaRotation: 0 },
              upper_arm_l: { deltaRotation: 0 },
              forearm_l: { deltaRotation: -6 },
              upper_arm_r: { deltaRotation: 0 },
              forearm_r: { deltaRotation: 6 },
            },
          },
        ],
      },
    ],
  };
}

async function main() {
  const charRecipe = buildCharacterRecipe();
  writeFileSync(path.join(here, 'sora.json'), JSON.stringify(charRecipe, null, 2));
  const { bytes: charBytes, report: charReport } = await compileCharacterJsonToNaht(charRecipe);
  writeFileSync(path.join(here, 'sora.naht'), Buffer.from(charBytes));

  const animRecipe = buildAnimationRecipe();
  writeFileSync(path.join(here, 'sora-animations.json'), JSON.stringify(animRecipe, null, 2));
  const { bytes: animBytes, report: animReport } = await compileAnimationJsonToNahta(animRecipe, charBytes);
  writeFileSync(path.join(here, 'sora.nahta'), Buffer.from(animBytes));

  console.log(JSON.stringify({ character: charReport, animation: animReport }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
