import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import * as THREE from 'three';
import { INVITATION_CONTENT as content } from '../data/content';
import { BotanicalCornerFlourish } from './FloralBotanicals';

const INTRO_BG_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const INTRO_BG_FRAGMENT = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uLightOn;
  uniform vec2 uResolution;

  float silkRipple(vec2 p, float t) {
    float w = sin(p.x * 2.4 + t * 0.45 + sin(p.y * 1.8 - t * 0.3));
    w += 0.5 * cos(p.y * 2.8 - t * 0.35 + sin(p.x * 2.0 + t * 0.25));
    return 0.5 + 0.5 * sin(w * 1.8);
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    float dist = length(uv);

    // Light pastel blush-ivory silk background right from t = 0
    float silk = silkRipple(uv * 1.25, uTime);
    vec3 softCore = vec3(0.992, 0.968, 0.952);
    vec3 softMid = mix(vec3(0.958, 0.902, 0.882), vec3(0.946, 0.890, 0.850), silk);
    vec3 softEdge = vec3(0.910, 0.842, 0.818);

    vec3 baseBg = mix(softCore, softMid, smoothstep(0.0, 0.58, dist));
    baseBg = mix(baseBg, softEdge, smoothstep(0.58, 1.2, dist));

    // Volumetric rotating golden sunbeams when spotlight illuminates
    float angle = atan(uv.y, uv.x);
    float rays = 0.5 + 0.5 * sin(angle * 10.0 + uTime * 0.42) * cos(angle * 6.0 - uTime * 0.28);
    float centerBloom = exp(-dist * 2.2) * uLightOn;

    vec3 warmSun = vec3(1.0, 0.94, 0.82);
    vec3 finalCol = mix(baseBg, vec3(1.0, 0.986, 0.968), centerBloom * 0.55);
    finalCol += warmSun * (centerBloom * 0.16 + rays * exp(-dist * 1.6) * 0.09 * uLightOn);

    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

const POINT_VERTEX = `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  uniform float uTime;
  uniform float uAlpha;
  uniform float uPixelRatio;

  void main() {
    vColor = aColor;
    vAlpha = uAlpha * (0.5 + 0.5 * (0.5 + 0.5 * sin(uTime * 2.2 + aPhase)));
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mvPos.z, 1.0));
  }
`;

const POINT_FRAGMENT = `
  precision mediump float;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = pow(1.0 - d * 2.0, 1.8);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`;

function easeOutCubic(x) {
  return 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
}

function easeInOutCubic(x) {
  const t = Math.min(Math.max(x, 0), 1);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function createPetalGeo() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.11);
  shape.bezierCurveTo(0.09, -0.04, 0.1, 0.07, 0, 0.13);
  shape.bezierCurveTo(-0.1, 0.07, -0.09, -0.04, 0, -0.11);
  const geo = new THREE.ShapeGeometry(shape, 8);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, (x * x - y * y * 0.5) * 0.4);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a small 3D 5-petal blossom geometry for WebGL floating flowers.
 */
function createBlossomGeo() {
  const shape = new THREE.Shape();
  const petals = 5;
  for (let i = 0; i < petals; i += 1) {
    const a0 = (i * Math.PI * 2) / petals;
    const aMid = a0 + Math.PI / petals;
    const a1 = ((i + 1) * Math.PI * 2) / petals;
    const rOuter = 0.16;
    const rInner = 0.045;
    if (i === 0) {
      shape.moveTo(Math.cos(a0) * rInner, Math.sin(a0) * rInner);
    }
    shape.quadraticCurveTo(
      Math.cos(aMid) * rOuter,
      Math.sin(aMid) * rOuter,
      Math.cos(a1) * rInner,
      Math.sin(a1) * rInner
    );
  }
  const geo = new THREE.ShapeGeometry(shape, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const r = Math.hypot(pos.getX(i), pos.getY(i));
    pos.setZ(i, r * r * 1.4);
  }
  geo.computeVertexNormals();
  return geo;
}

function getResponsiveMetrics() {
  const w = window.innerWidth;
  const h = Math.max(window.innerHeight, 1);
  const isNarrow = w < 640;
  const aspect = w / h;
  const ringScale = isNarrow ? Math.min(0.64, Math.max(0.48, aspect * 1.08)) : 1.0;
  const baseZ = isNarrow ? 8.8 : 7.6;
  const zoomDelta = isNarrow ? 1.15 : 1.75;
  const spreadX = isNarrow ? 4.8 : 6.8;
  const liftY = isNarrow ? 1.05 : 1.05;
  return { isNarrow, ringScale, baseZ, zoomDelta, spreadX, liftY };
}

/**
 * 20-Second Light-Theme Movie-Style 3D WebGL Opening Sequence
 * Clean, minimal cinema UI matching the original floating layout in soft blush-ivory light colors,
 * starting directly with the Left & Right Rings (no Bismillah screen).
 */
export default function WebGLIntro({ onComplete }) {
  const canvasRef = useRef(null);
  const [stage, setStage] = useState('rings');

  useEffect(() => {
    const container = canvasRef.current;
    if (!container) return undefined;

    let renderer;
    let frameId;
    let finished = false;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      const fallbackTimer = setTimeout(() => onComplete(), 1600);
      return () => clearTimeout(fallbackTimer);
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.autoClear = false;
    container.appendChild(renderer.domElement);

    // 1. Light Blush-Ivory Silk Background Shader
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const bgUniforms = {
      uTime: { value: 0 },
      uLightOn: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    };
    const bgGeo = new THREE.PlaneGeometry(2, 2);
    const bgMat = new THREE.ShaderMaterial({
      vertexShader: INTRO_BG_VERTEX,
      fragmentShader: INTRO_BG_FRAGMENT,
      uniforms: bgUniforms,
      depthWrite: false,
      depthTest: false,
    });
    bgScene.add(new THREE.Mesh(bgGeo, bgMat));

    // 2. Main 3D Stage Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      60
    );
    camera.position.set(0, 0, 7.6);

    const ambient = new THREE.AmbientLight('#FFF7EE', 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFF5DF', 2.8);
    keyLight.position.set(3, 5, 5);
    scene.add(keyLight);

    const roseRim = new THREE.DirectionalLight('#F5C0BA', 2.0);
    roseRim.position.set(-4, -2, 3);
    scene.add(roseRim);

    const centerSpot = new THREE.PointLight('#FFE7B8', 0.8, 20);
    centerSpot.position.set(0, 0.5, 3.2);
    scene.add(centerSpot);

    // Soft Floating Bokeh Dust
    const dustCount = 130;
    const dustPos = new Float32Array(dustCount * 3);
    const dustSizes = new Float32Array(dustCount);
    const dustPhases = new Float32Array(dustCount);
    const dustCols = new Float32Array(dustCount * 3);

    for (let i = 0; i < dustCount; i += 1) {
      dustPos[i * 3] = (Math.random() - 0.5) * 16;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      dustPos[i * 3 + 2] = -1.5 - Math.random() * 6;
      dustSizes[i] = 4 + Math.random() * 10;
      dustPhases[i] = Math.random() * Math.PI * 2;
      const warm = i % 2 === 0 ? new THREE.Color('#CFA263') : new THREE.Color('#CE8B85');
      dustCols[i * 3] = warm.r;
      dustCols[i * 3 + 1] = warm.g;
      dustCols[i * 3 + 2] = warm.b;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('aSize', new THREE.BufferAttribute(dustSizes, 1));
    dustGeo.setAttribute('aPhase', new THREE.BufferAttribute(dustPhases, 1));
    dustGeo.setAttribute('aColor', new THREE.BufferAttribute(dustCols, 3));

    const dustUniforms = {
      uTime: { value: 0 },
      uAlpha: { value: 0.45 },
      uPixelRatio: { value: pixelRatio },
    };
    const dustMat = new THREE.ShaderMaterial({
      vertexShader: POINT_VERTEX,
      fragmentShader: POINT_FRAGMENT,
      uniforms: dustUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    scene.add(new THREE.Points(dustGeo, dustMat));

    // Rings & Filigree Stage Group
    const stageGroup = new THREE.Group();
    let metrics = getResponsiveMetrics();
    stageGroup.scale.setScalar(metrics.ringScale);
    scene.add(stageGroup);

    const ringGeo = new THREE.TorusGeometry(0.76, 0.095, 32, 96);

    const goldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#D9B46B'),
      metalness: 0.94,
      roughness: 0.14,
    });
    const leftRing = new THREE.Mesh(ringGeo, goldMat);
    leftRing.position.set(-7.2, 0, 0);
    stageGroup.add(leftRing);

    const roseMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#D5938B'),
      metalness: 0.92,
      roughness: 0.16,
    });
    const rightRing = new THREE.Mesh(ringGeo, roseMat);
    rightRing.position.set(7.2, 0, 0.06);
    stageGroup.add(rightRing);

    const solitaireGroup = new THREE.Group();
    solitaireGroup.position.set(0, 0.86, 0);
    rightRing.add(solitaireGroup);

    const bezelGeo = new THREE.CylinderGeometry(0.14, 0.08, 0.12, 8);
    solitaireGroup.add(new THREE.Mesh(bezelGeo, goldMat));

    const diamondGeo = new THREE.OctahedronGeometry(0.21, 0);
    const diamondMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      metalness: 0.08,
      roughness: 0.03,
      clearcoat: 1.0,
      reflectivity: 1.0,
      emissive: new THREE.Color('#FFF1DE'),
      emissiveIntensity: 0.35,
    });
    const diamond = new THREE.Mesh(diamondGeo, diamondMat);
    diamond.position.y = 0.11;
    diamond.scale.set(1.05, 0.85, 1.05);
    solitaireGroup.add(diamond);

    // Dual Expanding Shockwave Halos when Rings Meet
    const waveGeo = new THREE.TorusGeometry(0.95, 0.024, 16, 84);
    const waveMat1 = new THREE.MeshBasicMaterial({ color: '#C89B54', transparent: true, opacity: 0 });
    const waveMat2 = new THREE.MeshBasicMaterial({ color: '#C9857E', transparent: true, opacity: 0 });
    const shockwave1 = new THREE.Mesh(waveGeo, waveMat1);
    const shockwave2 = new THREE.Mesh(waveGeo, waveMat2);
    stageGroup.add(shockwave1, shockwave2);

    // Orbital Filigree Halos
    const haloGeo1 = new THREE.TorusGeometry(1.55, 0.014, 16, 100);
    const haloMat1 = new THREE.MeshBasicMaterial({ color: '#B68F56', transparent: true, opacity: 0 });
    const halo1 = new THREE.Mesh(haloGeo1, haloMat1);
    halo1.rotation.set(1.15, 0.25, 0.1);
    stageGroup.add(halo1);

    const haloGeo2 = new THREE.TorusGeometry(1.36, 0.012, 16, 100);
    const haloMat2 = new THREE.MeshBasicMaterial({ color: '#B48D86', transparent: true, opacity: 0 });
    const halo2 = new THREE.Mesh(haloGeo2, haloMat2);
    halo2.rotation.set(-1.1, -0.35, 0.2);
    stageGroup.add(halo2);

    // 3D Celebration Sparkle Fountain (360 particles)
    const burstCount = 360;
    const burstPos = new Float32Array(burstCount * 3);
    const burstVel = [];
    const burstSizes = new Float32Array(burstCount);
    const burstPhases = new Float32Array(burstCount);
    const burstColors = new Float32Array(burstCount * 3);
    const burstPalette = [
      new THREE.Color('#C89B54'),
      new THREE.Color('#CA837D'),
      new THREE.Color('#9E82B4'),
      new THREE.Color('#E3BE83'),
    ];

    for (let i = 0; i < burstCount; i += 1) {
      burstPos[i * 3] = 0;
      burstPos[i * 3 + 1] = 0.45;
      burstPos[i * 3 + 2] = 0;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 1.2 + Math.random() * 3.8;
      burstVel.push({
        vx: Math.sin(phi) * Math.cos(theta) * speed,
        vy: Math.abs(Math.cos(phi)) * speed * 0.9 + 0.75,
        vz: Math.sin(phi) * Math.sin(theta) * speed * 0.65,
      });
      burstSizes[i] = 6 + Math.random() * 14;
      burstPhases[i] = Math.random() * Math.PI * 2;
      const col = burstPalette[i % burstPalette.length];
      burstColors[i * 3] = col.r;
      burstColors[i * 3 + 1] = col.g;
      burstColors[i * 3 + 2] = col.b;
    }

    const burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute('position', new THREE.BufferAttribute(burstPos, 3));
    burstGeo.setAttribute('aSize', new THREE.BufferAttribute(burstSizes, 1));
    burstGeo.setAttribute('aPhase', new THREE.BufferAttribute(burstPhases, 1));
    burstGeo.setAttribute('aColor', new THREE.BufferAttribute(burstColors, 3));

    const burstUniforms = {
      uTime: { value: 0 },
      uAlpha: { value: 0 },
      uPixelRatio: { value: pixelRatio },
    };
    const burstMat = new THREE.ShaderMaterial({
      vertexShader: POINT_VERTEX,
      fragmentShader: POINT_FRAGMENT,
      uniforms: burstUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    scene.add(new THREE.Points(burstGeo, burstMat));

    // 3D Celebration Tumbling Petals (70 petals)
    const petalCount = 70;
    const petalGeo = createPetalGeo();
    const petalMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.48,
      metalness: 0.08,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const petalMesh = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    scene.add(petalMesh);

    const petalStates = [];
    const petalPalette = [
      new THREE.Color('#E8A6A1'),
      new THREE.Color('#DFBA86'),
      new THREE.Color('#C4AED4'),
      new THREE.Color('#F3CEC8'),
    ];
    const dummy = new THREE.Object3D();

    for (let i = 0; i < petalCount; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 1.0 + Math.random() * 2.5;
      petalStates.push({
        x: 0,
        y: 0.45,
        z: (Math.random() - 0.5) * 0.7,
        vx: Math.cos(angle) * spd,
        vy: 1.5 + Math.random() * 2.3,
        vz: Math.sin(angle) * spd * 0.65,
        rx: Math.random() * 6,
        ry: Math.random() * 6,
        rz: Math.random() * 6,
        scale: 0.75 + Math.random() * 0.85,
      });
      petalMesh.setColorAt(i, petalPalette[i % petalPalette.length]);
    }
    if (petalMesh.instanceColor) petalMesh.instanceColor.needsUpdate = true;

    // 3D Floating Blossom Flowers (24 delicate 5-petal flowers gently drifting)
    const flowerCount = 24;
    const flowerGeo = createBlossomGeo();
    const flowerMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.42,
      metalness: 0.1,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
    });
    const flowerMesh = new THREE.InstancedMesh(flowerGeo, flowerMat, flowerCount);
    scene.add(flowerMesh);

    const flowerStates = [];
    const flowerPalette = [
      new THREE.Color('#F3C4BF'),
      new THREE.Color('#EAD0AB'),
      new THREE.Color('#DDD0EA'),
      new THREE.Color('#F9E4E0'),
    ];
    for (let i = 0; i < flowerCount; i += 1) {
      flowerStates.push({
        x: (Math.random() - 0.5) * 10,
        y: (Math.random() - 0.5) * 8,
        z: -1.5 + Math.random() * 2.5,
        speedY: 0.18 + Math.random() * 0.22,
        swayFreq: 0.6 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.9,
        scale: 0.65 + Math.random() * 0.65,
      });
      flowerMesh.setColorAt(i, flowerPalette[i % flowerPalette.length]);
    }
    if (flowerMesh.instanceColor) flowerMesh.instanceColor.needsUpdate = true;

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      metrics = getResponsiveMetrics();
      stageGroup.scale.setScalar(metrics.ringScale);
      renderer.setSize(w, h);
      bgUniforms.uResolution.value.set(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize, { passive: true });

    let currentStage = 'rings';
    const setStageSafe = (next) => {
      if (currentStage !== next) {
        currentStage = next;
        setStage(next);
      }
    };

    const clock = new THREE.Clock();
    const TOTAL_DURATION = 20.0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      bgUniforms.uTime.value = t;
      dustUniforms.uTime.value = t;
      burstUniforms.uTime.value = t;

      // ACT 1 (0.0s - 5.4s): Start directly with Left & Right Rings gliding in
      if (t < 5.4) {
        setStageSafe('rings');
      }

      const approach = easeOutCubic(t / 5.4);
      const meetX = 0.43;

      leftRing.position.x = -metrics.spreadX + (metrics.spreadX - meetX) * approach;
      rightRing.position.x = metrics.spreadX - (metrics.spreadX - meetX) * approach;

      leftRing.rotation.set(0.35, 0.42 + (1 - approach) * Math.PI * 2.0, -0.2);
      rightRing.rotation.set(-0.3, -0.45 - (1 - approach) * Math.PI * 2.0, 0.22);

      // Update gentle 3D floating blossom flowers throughout the intro
      for (let i = 0; i < flowerCount; i += 1) {
        const fs = flowerStates[i];
        fs.y -= fs.speedY * delta;
        if (fs.y < -4.6) fs.y = 4.6;
        const sx = Math.sin(t * fs.swayFreq + fs.phase) * 0.3;
        dummy.position.set(fs.x + sx, fs.y, fs.z);
        dummy.rotation.set(
          Math.sin(t * 0.7 + fs.phase) * 0.5,
          Math.cos(t * 0.6 + fs.phase) * 0.5,
          t * fs.rotSpeed + fs.phase
        );
        dummy.scale.setScalar(fs.scale * (metrics.isNarrow ? 0.78 : 1.0));
        dummy.updateMatrix();
        flowerMesh.setMatrixAt(i, dummy.matrix);
      }
      flowerMesh.instanceMatrix.needsUpdate = true;

      // ACT 2 (5.3s - 7.4s): Both meet in center + Dual Shockwaves + Camera push-in
      if (t >= 5.3 && t < 7.6) {
        if (t < 7.0) setStageSafe('meet');
        const p1 = (t - 5.3) / 1.8;
        shockwave1.scale.setScalar(1 + p1 * 4.0);
        waveMat1.opacity = Math.max(0, (1 - p1) * 0.78);

        if (t >= 5.65) {
          const p2 = (t - 5.65) / 1.8;
          shockwave2.scale.setScalar(1 + p2 * 3.4);
          waveMat2.opacity = Math.max(0, (1 - p2) * 0.65);
        }
      } else {
        waveMat1.opacity = 0;
        waveMat2.opacity = 0;
      }

      const camZoom = easeInOutCubic((t - 4.0) / 3.4);
      camera.position.z = metrics.baseZ - camZoom * metrics.zoomDelta;

      // ACT 3 (7.0s - 9.2s): Golden Sunlight Turns On!
      const lightProg = easeInOutCubic((t - 7.0) / 1.9);
      bgUniforms.uLightOn.value = lightProg;
      ambient.intensity = 1.35 + lightProg * 0.45;
      keyLight.intensity = 2.8 + lightProg * 1.2;
      centerSpot.intensity = 0.8 + lightProg * 7.5;

      if (t >= 7.0 && t < 9.0) {
        setStageSafe('light');
      }

      haloMat1.opacity = lightProg * 0.48;
      haloMat2.opacity = lightProg * 0.4;
      halo1.rotation.z = t * 0.25;
      halo2.rotation.z = -t * 0.2;

      const liftProg = easeInOutCubic((t - 8.2) / 2.2);
      stageGroup.position.y = liftProg * metrics.liftY;
      stageGroup.rotation.y = Math.sin(Math.max(0, t - 5.4) * 0.55) * 0.25;
      diamond.rotation.y = t * 1.35;

      // ACT 4 (9.0s+): Grand Celebration Burst (Sparkles + 3D Petals)
      if (t >= 9.0) {
        if (t < 11.4) setStageSafe('celebration');
        const burstAge = t - 9.0;
        const posAttr = burstGeo.attributes.position;
        for (let i = 0; i < burstCount; i += 1) {
          const v = burstVel[i];
          const px = posAttr.getX(i) + v.vx * delta * 0.55;
          const py = posAttr.getY(i) + (v.vy - burstAge * 0.52) * delta * 0.55;
          const pz = posAttr.getZ(i) + v.vz * delta * 0.55;
          posAttr.setXYZ(i, px, py, pz);
          v.vx *= 0.992;
          v.vz *= 0.992;
        }
        posAttr.needsUpdate = true;
        burstUniforms.uAlpha.value = Math.max(0.2, Math.min(0.95, 1.05 - burstAge * 0.08));

        petalMat.opacity = Math.max(0.25, Math.min(0.85, 1.05 - burstAge * 0.07));
        for (let i = 0; i < petalCount; i += 1) {
          const ps = petalStates[i];
          ps.x += ps.vx * delta * 0.45;
          ps.y += (ps.vy - burstAge * 0.68) * delta * 0.45;
          ps.z += ps.vz * delta * 0.45;
          ps.vx *= 0.992;
          ps.vz *= 0.992;
          dummy.position.set(ps.x, ps.y, ps.z);
          dummy.rotation.set(ps.rx + t * 1.1, ps.ry + t * 0.9, ps.rz + t * 0.7);
          dummy.scale.setScalar(ps.scale);
          dummy.updateMatrix();
          petalMesh.setMatrixAt(i, dummy.matrix);
        }
        petalMesh.instanceMatrix.needsUpdate = true;
      }

      // ACT 5 (11.4s - 20.0s): Couple Name Display & Venue Reveal
      if (t >= 11.4) {
        setStageSafe('names');
      }

      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(scene, camera);

      if (t >= TOTAL_DURATION && !finished) {
        finished = true;
        onComplete();
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      bgGeo.dispose();
      bgMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      ringGeo.dispose();
      goldMat.dispose();
      roseMat.dispose();
      bezelGeo.dispose();
      diamondGeo.dispose();
      diamondMat.dispose();
      waveGeo.dispose();
      waveMat1.dispose();
      waveMat2.dispose();
      haloGeo1.dispose();
      haloMat1.dispose();
      haloGeo2.dispose();
      haloMat2.dispose();
      burstGeo.dispose();
      burstMat.dispose();
      petalGeo.dispose();
      petalMat.dispose();
      flowerGeo.dispose();
      flowerMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onComplete]);

  return (
    <motion.div
      key="webgl-movie-intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.0, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 overflow-hidden bg-ivory-canvas"
      role="dialog"
      aria-modal="true"
      aria-label={content.loaderLabel}
    >
      {/* Fullscreen Light-Theme 20-Second WebGL Cinema Canvas */}
      <div ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Botanical Corner Flowers (Responsive for Mobile & Desktop) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.9, scale: 1 }}
        transition={{ duration: 1.2 }}
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        <BotanicalCornerFlourish className="absolute -top-2 -left-2 w-28 sm:w-44" />
        <BotanicalCornerFlourish flipX className="hidden sm:block absolute -top-2 -right-2 w-44" />
        <BotanicalCornerFlourish flipY className="absolute -bottom-2 -left-2 w-28 sm:w-44" />
        <BotanicalCornerFlourish flipX flipY className="absolute -bottom-2 -right-2 w-28 sm:w-44" />
      </motion.div>

      {/* Top Skip Intro Control */}
      <button
        type="button"
        onClick={onComplete}
        className="fixed top-4 right-4 sm:top-5 sm:right-5 z-20 rounded-full border border-mauve/45 bg-ivory-paper/85 px-3.5 py-1.5 sm:px-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-ink backdrop-blur-md transition hover:bg-mauve-deep hover:text-ivory-paper"
      >
        {content.skipIntro} →
      </button>

      {/* Act 4 & 5: Celebration Whisper -> Clean Name Display (Single Absolute Slot, Zero Jump) */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-end pb-12 sm:pb-20 px-5 text-center">
        <AnimatePresence mode="wait">
          {stage === 'celebration' && (
            <motion.div
              key="celebration-caption"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.45 } }}
              transition={{ duration: 0.7 }}
              className="pb-6 sm:pb-8"
            >
              <p className="font-serif italic text-2xl sm:text-3xl text-mauve-deep">
                {content.introSubtitle}
              </p>
            </motion.div>
          )}

          {stage === 'names' && (
            <motion.div
              key="names-caption"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-xs sm:max-w-2xl"
            >
              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.15em' }}
                animate={{ opacity: 1, letterSpacing: '0.24em' }}
                transition={{ delay: 0.2, duration: 0.9 }}
                className="font-display text-[11px] sm:text-sm uppercase text-ink-soft"
              >
                {content.event.title}
              </motion.p>

              <h1 className="mt-2.5 sm:mt-3 font-serif italic font-semibold text-3xl sm:text-6xl leading-tight text-antique-gradient drop-shadow-sm">
                <motion.span
                  initial={{ opacity: 0, x: -36 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45, duration: 1.0, ease: 'easeOut' }}
                  className="inline-block"
                >
                  {content.couple.bride}
                </motion.span>{' '}
                <motion.span
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1, duration: 0.7 }}
                  className="inline-block font-serif italic text-mauve-deep mx-1"
                >
                  &amp;
                </motion.span>{' '}
                <motion.span
                  initial={{ opacity: 0, x: 36 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.5, duration: 1.0, ease: 'easeOut' }}
                  className="inline-block"
                >
                  {content.couple.groom}
                </motion.span>
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.35, duration: 0.9 }}
                className="mt-4 space-y-1"
              >
                <p className="font-display text-xs sm:text-sm uppercase tracking-[0.24em] text-ink">
                  {content.event.fullDateDisplay} • {content.event.timeDisplay}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-mauve-deep">
                  {content.venue.name}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle 20-Second Cinema Progress Bar */}
      <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-20 h-1 bg-mauve/20">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 20, ease: 'linear' }}
          style={{ transformOrigin: 'left' }}
          className="h-full w-full bg-gradient-to-r from-[#C89B54] via-[#D5938B] to-[#8E6760]"
        />
      </div>
    </motion.div>
  );
}
