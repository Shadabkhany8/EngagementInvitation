import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import * as THREE from 'three';
import { useLanguage } from '../context/LanguageContext';
import { EditorialFlourish } from './FloralBotanicals';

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

    // Soft pastel blush-ivory silk background right from t = 0
    float silk = silkRipple(uv * 1.25, uTime);
    vec3 softCore = vec3(0.988, 0.962, 0.946);
    vec3 softMid = mix(vec3(0.955, 0.898, 0.878), vec3(0.942, 0.885, 0.845), silk);
    vec3 softEdge = vec3(0.905, 0.835, 0.810);

    vec3 baseBg = mix(softCore, softMid, smoothstep(0.0, 0.58, dist));
    baseBg = mix(baseBg, softEdge, smoothstep(0.58, 1.2, dist));

    // Radiant golden-pearl spotlight & rotating sunbeams when the light turns on
    float angle = atan(uv.y, uv.x);
    float rays = 0.5 + 0.5 * sin(angle * 10.0 + uTime * 0.45) * cos(angle * 6.0 - uTime * 0.3);
    float centerBloom = exp(-dist * 2.2) * uLightOn;

    vec3 warmSun = vec3(1.0, 0.94, 0.82);
    vec3 finalCol = mix(baseBg, vec3(1.0, 0.985, 0.965), centerBloom * 0.55);
    finalCol += warmSun * (centerBloom * 0.16 + rays * exp(-dist * 1.6) * 0.085 * uLightOn);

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
    gl_PointSize = aSize * uPixelRatio * (19.0 / max(-mvPos.z, 1.0));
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

const STAGE_LABELS = {
  en: {
    rings: '01 • Two Rings Approaching',
    meet: '02 • Meeting in the Center',
    light: '03 • Golden Light',
    celebration: '04 • Celebration of Joy',
    names: '05 • Mehvish & Fahad',
  },
  hi: {
    rings: '01 • दो अंगूठियों का सफ़र',
    meet: '02 • ख़ूबसूरत मिलाप',
    light: '03 • सुनहरी रोशनी',
    celebration: '04 • ख़ुशियों का जश्न',
    names: '05 • मेहविश और फ़हद',
  },
};

/**
 * 20-Second Light-Theme Movie-Style 3D WebGL Opening Sequence
 * Starts immediately with the Left & Right Rings (no Bismillah screen):
 * Act 1 (0.0s - 5.4s)  : Left Gold Ring & Right Rose-Gold Diamond Ring glide in with sparkle trails
 * Act 2 (5.4s - 7.4s)  : Both rings meet & interlock at center with dual shockwave halos
 * Act 3 (7.2s - 9.4s)  : Radiant golden-pearl light turns on + orbital filigree halos appear
 * Act 4 (9.0s - 11.6s) : Celebration burst (360 sparkles + 75 tumbling petals) + poetic subtitle
 * Act 5 (11.2s - 20.0s): Frosted glass-ivory plaque & couple name reveal before entering main card
 */
export default function WebGLIntro({ onComplete }) {
  const { lang, setLang, content } = useLanguage();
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

    // 1. Light Blush-Ivory Background Silk Shader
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

    // Soft Ambient Floating Bokeh Dust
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

    // Rich Antique-Gold & Rose Sparkle Comet Trails (visible against light background)
    const trailCount = 90;
    const trailPos = new Float32Array(trailCount * 3);
    const trailSizes = new Float32Array(trailCount);
    const trailPhases = new Float32Array(trailCount);
    const trailCols = new Float32Array(trailCount * 3);

    for (let i = 0; i < trailCount; i += 1) {
      const isLeft = i < trailCount / 2;
      trailPos[i * 3] = isLeft ? -8 : 8;
      trailPos[i * 3 + 1] = (Math.random() - 0.5) * 0.6;
      trailPos[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
      trailSizes[i] = 6 + Math.random() * 11;
      trailPhases[i] = Math.random() * Math.PI * 2;
      const c = isLeft ? new THREE.Color('#C89B54') : new THREE.Color('#C97E78');
      trailCols[i * 3] = c.r;
      trailCols[i * 3 + 1] = c.g;
      trailCols[i * 3 + 2] = c.b;
    }

    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
    trailGeo.setAttribute('aSize', new THREE.BufferAttribute(trailSizes, 1));
    trailGeo.setAttribute('aPhase', new THREE.BufferAttribute(trailPhases, 1));
    trailGeo.setAttribute('aColor', new THREE.BufferAttribute(trailCols, 3));

    const trailUniforms = {
      uTime: { value: 0 },
      uAlpha: { value: 0.85 },
      uPixelRatio: { value: pixelRatio },
    };
    const trailMat = new THREE.ShaderMaterial({
      vertexShader: POINT_VERTEX,
      fragmentShader: POINT_FRAGMENT,
      uniforms: trailUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    stageGroup.add(new THREE.Points(trailGeo, trailMat));

    // Dual Expanding Shockwave Halos when Rings Meet
    const waveGeo = new THREE.TorusGeometry(0.95, 0.024, 16, 84);
    const waveMat1 = new THREE.MeshBasicMaterial({ color: '#C89B54', transparent: true, opacity: 0 });
    const waveMat2 = new THREE.MeshBasicMaterial({ color: '#C9857E', transparent: true, opacity: 0 });
    const shockwave1 = new THREE.Mesh(waveGeo, waveMat1);
    const shockwave2 = new THREE.Mesh(waveGeo, waveMat2);
    stageGroup.add(shockwave1, shockwave2);

    // Orbital Filigree Halos + Starlight Gems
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

    const orbitSparkleGeo = new THREE.OctahedronGeometry(0.048, 0);
    const orbitSparkleMat = new THREE.MeshBasicMaterial({
      color: '#D5AF6E',
      transparent: true,
      opacity: 0,
    });
    const orbitSparkles = [];
    for (let i = 0; i < 6; i += 1) {
      const sp = new THREE.Mesh(orbitSparkleGeo, orbitSparkleMat);
      stageGroup.add(sp);
      orbitSparkles.push({ mesh: sp, angle: (i * Math.PI * 2) / 6, radius: 1.5, speed: 0.55 + (i % 3) * 0.16 });
    }

    // 3D Celebration Sparkle Fountain (360 particles - tuned for light background contrast)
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
      const speed = 1.15 + Math.random() * 3.6;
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

    // 3D Celebration Tumbling Petals (75 petals)
    const petalCount = 75;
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
        scale: 0.78 + Math.random() * 0.85,
      });
      petalMesh.setColorAt(i, petalPalette[i % petalPalette.length]);
    }
    if (petalMesh.instanceColor) petalMesh.instanceColor.needsUpdate = true;

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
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
      trailUniforms.uTime.value = t;
      burstUniforms.uTime.value = t;

      // ACT 1 (0.0s - 5.4s): Start directly with Left & Right Rings gliding in
      if (t < 5.4) {
        setStageSafe('rings');
      }

      const approach = easeOutCubic(t / 5.4);
      const isNarrow = window.innerWidth < 640;
      const spreadX = isNarrow ? 4.2 : 6.8;
      const meetX = 0.43;

      leftRing.position.x = -spreadX + (spreadX - meetX) * approach;
      rightRing.position.x = spreadX - (spreadX - meetX) * approach;

      leftRing.rotation.set(0.35, 0.42 + (1 - approach) * Math.PI * 2.2, -0.2);
      rightRing.rotation.set(-0.3, -0.45 - (1 - approach) * Math.PI * 2.2, 0.22);

      // Update comet sparkle trail behind each incoming ring
      const trailPosAttr = trailGeo.attributes.position;
      const trailFade = Math.max(0, 1 - Math.max(0, t - 4.8) / 1.0);
      trailUniforms.uAlpha.value = t < 5.8 ? 0.88 * trailFade : 0;
      for (let i = 0; i < trailCount; i += 1) {
        const isLeft = i < trailCount / 2;
        const idxRatio = (i % (trailCount / 2)) / (trailCount / 2);
        const baseX = isLeft ? leftRing.position.x : rightRing.position.x;
        const dir = isLeft ? -1 : 1;
        const offsetX = dir * (0.35 + idxRatio * 2.2) * (1 - approach * 0.75);
        const waveY = Math.sin(t * 5.0 + i) * 0.28 * (1 - idxRatio * 0.4);
        trailPosAttr.setXYZ(i, baseX + offsetX, waveY, Math.sin(i * 1.7) * 0.35);
      }
      trailPosAttr.needsUpdate = true;

      // ACT 2 (5.3s - 7.4s): Both meet in center + Dual Shockwaves + Camera push-in
      if (t >= 5.3 && t < 7.6) {
        if (t < 7.0) setStageSafe('meet');
        const p1 = (t - 5.3) / 1.9;
        shockwave1.scale.setScalar(1 + p1 * 4.0);
        waveMat1.opacity = Math.max(0, (1 - p1) * 0.75);

        if (t >= 5.65) {
          const p2 = (t - 5.65) / 1.9;
          shockwave2.scale.setScalar(1 + p2 * 3.4);
          waveMat2.opacity = Math.max(0, (1 - p2) * 0.65);
        }
      } else {
        waveMat1.opacity = 0;
        waveMat2.opacity = 0;
      }

      const camZoom = easeInOutCubic((t - 4.0) / 3.4);
      camera.position.z = 7.6 - camZoom * 1.75;

      // ACT 3 (7.0s - 9.2s): Golden Sunlight Bloom Turns On!
      const lightProg = easeInOutCubic((t - 7.0) / 2.0);
      bgUniforms.uLightOn.value = lightProg;
      ambient.intensity = 1.35 + lightProg * 0.45;
      keyLight.intensity = 2.8 + lightProg * 1.2;
      centerSpot.intensity = 0.8 + lightProg * 7.5;

      if (t >= 7.0 && t < 9.0) {
        setStageSafe('light');
      }

      // Fade in Orbital Filigree Halos + Starlight Gems
      haloMat1.opacity = lightProg * 0.5;
      haloMat2.opacity = lightProg * 0.42;
      halo1.rotation.z = t * 0.25;
      halo2.rotation.z = -t * 0.2;

      orbitSparkleMat.opacity = lightProg * 0.9;
      orbitSparkles.forEach((s, idx) => {
        const a = s.angle + t * s.speed;
        s.mesh.position.set(
          Math.cos(a) * s.radius,
          Math.sin(a * 1.3) * 0.55,
          Math.sin(a) * s.radius * 0.6
        );
        s.mesh.scale.setScalar(0.55 + 0.45 * Math.sin(t * 3.2 + idx));
      });

      // Gently lift rings upward to frame the frosted ivory name card below
      const liftProg = easeInOutCubic((t - 8.2) / 2.2);
      stageGroup.position.y = liftProg * (isNarrow ? 1.25 : 1.18);
      stageGroup.rotation.y = Math.sin(Math.max(0, t - 5.4) * 0.55) * 0.25;
      diamond.rotation.y = t * 1.35;

      // ACT 4 (9.0s+): Grand Celebration Burst (Sparkles + 3D Petals)
      if (t >= 9.0) {
        if (t < 11.4) setStageSafe('celebration');
        const burstAge = t - 9.0;
        const posAttr = burstGeo.attributes.position;
        for (let i = 0; i < burstCount; i += 1) {
          const v = burstVel[i];
          const px = posAttr.getX(i) + v.vx * delta * 0.5;
          const py = posAttr.getY(i) + (v.vy - burstAge * 0.38) * delta * 0.5;
          const pz = posAttr.getZ(i) + v.vz * delta * 0.5;
          posAttr.setXYZ(i, px, py, pz);
          v.vx *= 0.992;
          v.vz *= 0.992;
        }
        posAttr.needsUpdate = true;
        burstUniforms.uAlpha.value = Math.max(0.22, Math.min(0.92, 1.05 - burstAge * 0.07));

        petalMat.opacity = Math.max(0.28, Math.min(0.85, 1.05 - burstAge * 0.06));
        for (let i = 0; i < petalCount; i += 1) {
          const ps = petalStates[i];
          ps.x += ps.vx * delta * 0.42;
          ps.y += (ps.vy - burstAge * 0.5) * delta * 0.42;
          ps.z += ps.vz * delta * 0.42;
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

      // ACT 5 (11.4s - 20.0s): Frosted Ivory Plaque & Couple Name Reveal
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
      trailGeo.dispose();
      trailMat.dispose();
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
      orbitSparkleGeo.dispose();
      orbitSparkleMat.dispose();
      burstGeo.dispose();
      burstMat.dispose();
      petalGeo.dispose();
      petalMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onComplete]);

  const stageText = (STAGE_LABELS[lang] || STAGE_LABELS.en)[stage];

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

      {/* Delicate Ornamental Stage Frame */}
      <div className="pointer-events-none fixed inset-3 sm:inset-5 z-10 rounded-3xl border border-mauve/30" />

      {/* Top Light-Theme Cinema HUD: Chapter Indicator + Language Switcher & Skip */}
      <div className="fixed top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 z-20 flex items-center justify-between gap-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.35 }}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-mauve/40 bg-ivory-paper/85 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-mauve-deep backdrop-blur-md shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
            <span>{stageText}</span>
          </motion.div>
        </AnimatePresence>

        <div className="ml-auto flex items-center gap-2">
          {/* Language Switcher right inside the Intro */}
          <div
            className="inline-flex items-center rounded-full border border-mauve/45 bg-ivory-paper/85 p-0.5 text-[11px] font-medium text-ink-soft backdrop-blur-md shadow-sm"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 transition-all ${
                lang === 'en'
                  ? 'bg-mauve-deep text-ivory-paper font-semibold'
                  : 'opacity-80 hover:opacity-100'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`rounded-full px-2.5 py-1 transition-all ${
                lang === 'hi'
                  ? 'bg-mauve-deep text-ivory-paper font-semibold'
                  : 'opacity-80 hover:opacity-100'
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="rounded-full border border-mauve/45 bg-ivory-paper/85 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-ink backdrop-blur-md shadow-sm transition hover:bg-mauve-deep hover:text-ivory-paper"
          >
            {content.skipIntro} →
          </button>
        </div>
      </div>

      {/* Act 4: Poetic Celebration Whisper right as Sparkles Burst */}
      <AnimatePresence>
        {stage === 'celebration' && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.6 } }}
            transition={{ duration: 0.8 }}
            className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-end pb-20 sm:pb-24 px-4 text-center"
          >
            <div className="ivory-card rounded-full px-7 py-3.5 shadow-soft">
              <p className="font-serif italic text-xl sm:text-2xl text-mauve-deep">
                {content.introSubtitle}
              </p>
              <p className="mt-0.5 font-display text-[11px] sm:text-xs uppercase tracking-[0.28em] text-ink-soft">
                {content.event.title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Act 5: Frosted Glass-Ivory Editorial Plaque & Couple Name Reveal */}
      <div className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-end pb-10 sm:pb-14 px-4 text-center">
        <AnimatePresence>
          {stage === 'names' && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
              className="ivory-card relative w-full max-w-xl rounded-3xl px-6 py-7 sm:px-10 sm:py-8 shadow-arch"
            >
              {/* Delicate Corner Brackets */}
              <div className="pointer-events-none absolute top-3.5 left-3.5 h-6 w-6 border-t border-l border-mauve/55 rounded-tl-lg" />
              <div className="pointer-events-none absolute top-3.5 right-3.5 h-6 w-6 border-t border-r border-mauve/55 rounded-tr-lg" />
              <div className="pointer-events-none absolute bottom-3.5 left-3.5 h-6 w-6 border-b border-l border-mauve/55 rounded-bl-lg" />
              <div className="pointer-events-none absolute bottom-3.5 right-3.5 h-6 w-6 border-b border-r border-mauve/55 rounded-br-lg" />

              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.15em' }}
                animate={{ opacity: 1, letterSpacing: '0.26em' }}
                transition={{ delay: 0.2, duration: 0.85 }}
                className="font-display text-xs sm:text-sm uppercase text-ink-soft"
              >
                {content.event.title}
              </motion.p>

              <EditorialFlourish className="my-2.5" />

              <h1
                className={`font-serif font-semibold text-3xl sm:text-5xl leading-tight text-antique-gradient ${
                  lang === 'hi' ? 'not-italic' : 'italic'
                }`}
              >
                <motion.span
                  initial={{ opacity: 0, x: -32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45, duration: 0.95, ease: 'easeOut' }}
                  className="inline-block"
                >
                  {content.couple.bride}
                </motion.span>{' '}
                <motion.span
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.05, duration: 0.65 }}
                  className="inline-block font-serif italic text-mauve-deep mx-1"
                >
                  &amp;
                </motion.span>{' '}
                <motion.span
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4, duration: 0.95, ease: 'easeOut' }}
                  className="inline-block"
                >
                  {content.couple.groom}
                </motion.span>
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2, duration: 0.85 }}
                className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-mauve/35 bg-ivory-blush/85 px-5 py-1.5 text-xs font-display uppercase tracking-[0.18em] text-ink"
              >
                <span>{content.event.fullDateDisplay}</span>
                <span className="text-mauve-deep">•</span>
                <span>{content.event.timeDisplay}</span>
                <span className="text-mauve-deep">•</span>
                <span className="text-mauve-deep font-medium">{content.venue.name}</span>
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
