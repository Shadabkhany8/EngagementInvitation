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

    // Velvet starlight twilight before the light turns on
    vec3 duskCore = vec3(0.17, 0.10, 0.13);
    vec3 duskEdge = vec3(0.05, 0.03, 0.045);
    vec3 darkBg = mix(duskCore, duskEdge, smoothstep(0.0, 1.0, dist));

    // Warm radiant blush-ivory & flowing silk champagne once stage light turns on
    float silk = silkRipple(uv * 1.3, uTime);
    vec3 litCore = vec3(1.0, 0.982, 0.958);
    vec3 litMid = mix(vec3(0.968, 0.912, 0.884), vec3(0.952, 0.892, 0.822), silk);
    vec3 litEdge = vec3(0.912, 0.832, 0.802);
    vec3 litBg = mix(litCore, litMid, smoothstep(0.0, 0.58, dist));
    litBg = mix(litBg, litEdge, smoothstep(0.58, 1.2, dist));

    // Volumetric rotating golden sunbeams when spotlight illuminates
    float angle = atan(uv.y, uv.x);
    float rays = 0.5 + 0.5 * sin(angle * 10.0 + uTime * 0.42) * cos(angle * 6.0 - uTime * 0.28);
    float centerBloom = exp(-dist * 2.3) * uLightOn;
    litBg += vec3(0.98, 0.88, 0.72) * (centerBloom * 0.28 + rays * exp(-dist * 1.65) * 0.12 * uLightOn);

    vec3 finalCol = mix(darkBg, litBg, uLightOn);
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
    vAlpha = uAlpha * (0.45 + 0.55 * (0.5 + 0.5 * sin(uTime * 2.2 + aPhase)));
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
    float glow = pow(1.0 - d * 2.0, 2.0);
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
    bismillah: '01 • In The Name of Allah',
    rings: '02 • Two Souls Approaching',
    meet: '03 • The Sacred Union',
    light: '04 • A New Light',
    celebration: '05 • Celebration of Joy',
    names: '06 • Mehvish & Fahad',
  },
  hi: {
    bismillah: '01 • अल्लाह के नाम से',
    rings: '02 • दो रूहों का सफ़र',
    meet: '03 • ख़ूबसूरत मिलाप',
    light: '04 • एक नई रोशनी',
    celebration: '05 • ख़ुशियों का जश्न',
    names: '06 • मेहविश और फ़हद',
  },
};

/**
 * 20-Second Enhanced Movie-Style 3D WebGL Opening Sequence
 */
export default function WebGLIntro({ onComplete }) {
  const { lang, setLang, content } = useLanguage();
  const canvasRef = useRef(null);
  const [stage, setStage] = useState('bismillah');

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
      const fallbackTimer = setTimeout(() => onComplete(), 1800);
      return () => clearTimeout(fallbackTimer);
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    renderer.autoClear = false;
    container.appendChild(renderer.domElement);

    // 1. Background Shader Scene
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

    const ambient = new THREE.AmbientLight('#FFEEDD', 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFF5DF', 1.4);
    keyLight.position.set(3, 5, 5);
    scene.add(keyLight);

    const roseRim = new THREE.DirectionalLight('#F5C0BA', 1.25);
    roseRim.position.set(-4, -2, 3);
    scene.add(roseRim);

    const centerSpot = new THREE.PointLight('#FFE7B8', 0, 20);
    centerSpot.position.set(0, 0.5, 3.0);
    scene.add(centerSpot);

    // Starlight Dusk Field
    const starCount = 200;
    const starPos = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    const starPhases = new Float32Array(starCount);
    const starCols = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i += 1) {
      starPos[i * 3] = (Math.random() - 0.5) * 18;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      starPos[i * 3 + 2] = -2 - Math.random() * 8;
      starSizes[i] = 3 + Math.random() * 8;
      starPhases[i] = Math.random() * Math.PI * 2;
      const warm = i % 2 === 0 ? new THREE.Color('#F9E3BD') : new THREE.Color('#F3C7C2');
      starCols[i * 3] = warm.r;
      starCols[i * 3 + 1] = warm.g;
      starCols[i * 3 + 2] = warm.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(starSizes, 1));
    starGeo.setAttribute('aPhase', new THREE.BufferAttribute(starPhases, 1));
    starGeo.setAttribute('aColor', new THREE.BufferAttribute(starCols, 3));

    const starUniforms = {
      uTime: { value: 0 },
      uAlpha: { value: 0.85 },
      uPixelRatio: { value: pixelRatio },
    };
    const starMat = new THREE.ShaderMaterial({
      vertexShader: POINT_VERTEX,
      fragmentShader: POINT_FRAGMENT,
      uniforms: starUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Rings & Filigree Stage Group
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const ringGeo = new THREE.TorusGeometry(0.76, 0.095, 32, 96);

    const goldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#E3C37A'),
      metalness: 0.94,
      roughness: 0.14,
      emissive: new THREE.Color('#5A4016'),
      emissiveIntensity: 0.25,
    });
    const leftRing = new THREE.Mesh(ringGeo, goldMat);
    leftRing.position.set(-7.5, 0, 0);
    leftRing.visible = false;
    stageGroup.add(leftRing);

    const roseMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#DE9E95'),
      metalness: 0.92,
      roughness: 0.16,
      emissive: new THREE.Color('#522A25'),
      emissiveIntensity: 0.25,
    });
    const rightRing = new THREE.Mesh(ringGeo, roseMat);
    rightRing.position.set(7.5, 0, 0.06);
    rightRing.visible = false;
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
      emissiveIntensity: 0.48,
    });
    const diamond = new THREE.Mesh(diamondGeo, diamondMat);
    diamond.position.y = 0.11;
    diamond.scale.set(1.05, 0.85, 1.05);
    solitaireGroup.add(diamond);

    // Comet Sparkle Trails attached behind incoming rings (40 particles each)
    const trailCount = 80;
    const trailPos = new Float32Array(trailCount * 3);
    const trailSizes = new Float32Array(trailCount);
    const trailPhases = new Float32Array(trailCount);
    const trailCols = new Float32Array(trailCount * 3);

    for (let i = 0; i < trailCount; i += 1) {
      const isLeft = i < trailCount / 2;
      trailPos[i * 3] = isLeft ? -8 : 8;
      trailPos[i * 3 + 1] = (Math.random() - 0.5) * 0.6;
      trailPos[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
      trailSizes[i] = 5 + Math.random() * 10;
      trailPhases[i] = Math.random() * Math.PI * 2;
      const c = isLeft ? new THREE.Color('#FFE09E') : new THREE.Color('#F6B9B2');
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
      uAlpha: { value: 0 },
      uPixelRatio: { value: pixelRatio },
    };
    const trailMat = new THREE.ShaderMaterial({
      vertexShader: POINT_VERTEX,
      fragmentShader: POINT_FRAGMENT,
      uniforms: trailUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    stageGroup.add(new THREE.Points(trailGeo, trailMat));

    // Dual Expanding Shockwave Halos when Rings Meet
    const waveGeo = new THREE.TorusGeometry(0.95, 0.022, 16, 84);
    const waveMat1 = new THREE.MeshBasicMaterial({ color: '#FFEEC8', transparent: true, opacity: 0 });
    const waveMat2 = new THREE.MeshBasicMaterial({ color: '#F3B7B0', transparent: true, opacity: 0 });
    const shockwave1 = new THREE.Mesh(waveGeo, waveMat1);
    const shockwave2 = new THREE.Mesh(waveGeo, waveMat2);
    stageGroup.add(shockwave1, shockwave2);

    // Orbital Filigree Halos + Starlight Gems (fade in after the light turns on)
    const haloGeo1 = new THREE.TorusGeometry(1.55, 0.014, 16, 100);
    const haloMat1 = new THREE.MeshBasicMaterial({ color: '#CFA96D', transparent: true, opacity: 0 });
    const halo1 = new THREE.Mesh(haloGeo1, haloMat1);
    halo1.rotation.set(1.15, 0.25, 0.1);
    stageGroup.add(halo1);

    const haloGeo2 = new THREE.TorusGeometry(1.36, 0.012, 16, 100);
    const haloMat2 = new THREE.MeshBasicMaterial({ color: '#CC978F', transparent: true, opacity: 0 });
    const halo2 = new THREE.Mesh(haloGeo2, haloMat2);
    halo2.rotation.set(-1.1, -0.35, 0.2);
    stageGroup.add(halo2);

    const orbitSparkleGeo = new THREE.OctahedronGeometry(0.045, 0);
    const orbitSparkleMat = new THREE.MeshBasicMaterial({
      color: '#FFFDF7',
      transparent: true,
      opacity: 0,
    });
    const orbitSparkles = [];
    for (let i = 0; i < 6; i += 1) {
      const sp = new THREE.Mesh(orbitSparkleGeo, orbitSparkleMat);
      stageGroup.add(sp);
      orbitSparkles.push({ mesh: sp, angle: (i * Math.PI * 2) / 6, radius: 1.5, speed: 0.55 + (i % 3) * 0.16 });
    }

    // 3D Celebration Sparkle Fountain (360 particles)
    const burstCount = 360;
    const burstPos = new Float32Array(burstCount * 3);
    const burstVel = [];
    const burstSizes = new Float32Array(burstCount);
    const burstPhases = new Float32Array(burstCount);
    const burstColors = new Float32Array(burstCount * 3);
    const burstPalette = [
      new THREE.Color('#FFE09E'),
      new THREE.Color('#F3B4AD'),
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#D5BCE0'),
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
      burstSizes[i] = 6 + Math.random() * 15;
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
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Points(burstGeo, burstMat));

    // 3D Celebration Tumbling Petals (75 petals)
    const petalCount = 75;
    const petalGeo = createPetalGeo();
    const petalMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.45,
      metalness: 0.08,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const petalMesh = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    scene.add(petalMesh);

    const petalStates = [];
    const petalPalette = [
      new THREE.Color('#F7C7C2'),
      new THREE.Color('#F1D4A9'),
      new THREE.Color('#E3D0EB'),
      new THREE.Color('#FFF3EC'),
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

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      renderer.setSize(w, h);
      bgUniforms.uResolution.value.set(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize, { passive: true });

    let currentStage = 'bismillah';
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
      starUniforms.uTime.value = t;
      trailUniforms.uTime.value = t;
      burstUniforms.uTime.value = t;

      // ACT 1 (0.0s - 2.2s): Starlit twilight + Bismillah
      if (t < 2.2) {
        setStageSafe('bismillah');
      }

      // ACT 2 (2.2s - 6.2s): Left & Right Rings glide in with Comet Sparkle Trails
      if (t >= 2.2) {
        leftRing.visible = true;
        rightRing.visible = true;
        if (t < 6.2) setStageSafe('rings');

        const approach = easeOutCubic((t - 2.2) / 4.0);
        const isNarrow = window.innerWidth < 640;
        const spreadX = isNarrow ? 4.2 : 6.8;
        const meetX = 0.43;

        leftRing.position.x = -spreadX + (spreadX - meetX) * approach;
        rightRing.position.x = spreadX - (spreadX - meetX) * approach;

        leftRing.rotation.set(0.35, 0.42 + (1 - approach) * Math.PI * 2.0, -0.2);
        rightRing.rotation.set(-0.3, -0.45 - (1 - approach) * Math.PI * 2.0, 0.22);

        // Update comet trail behind each ring
        const trailPosAttr = trailGeo.attributes.position;
        const trailFade = Math.max(0, 1 - Math.max(0, t - 5.6) / 1.0);
        trailUniforms.uAlpha.value = t < 6.6 ? 0.9 * trailFade : 0;
        for (let i = 0; i < trailCount; i += 1) {
          const isLeft = i < trailCount / 2;
          const idxRatio = (i % (trailCount / 2)) / (trailCount / 2);
          const baseX = isLeft ? leftRing.position.x : rightRing.position.x;
          const dir = isLeft ? -1 : 1;
          const offsetX = dir * (0.35 + idxRatio * 2.1) * (1 - approach * 0.7);
          const waveY = Math.sin(t * 5.0 + i) * 0.28 * (1 - idxRatio * 0.4);
          trailPosAttr.setXYZ(i, baseX + offsetX, waveY, (Math.sin(i * 1.7) * 0.35));
        }
        trailPosAttr.needsUpdate = true;
      }

      // ACT 3 (6.1s - 8.2s): Both meet in center + Dual Shockwaves + Camera push-in
      if (t >= 6.1 && t < 8.4) {
        if (t < 7.9) setStageSafe('meet');
        const p1 = (t - 6.1) / 1.8;
        shockwave1.scale.setScalar(1 + p1 * 4.0);
        waveMat1.opacity = Math.max(0, (1 - p1) * 0.78);

        if (t >= 6.45) {
          const p2 = (t - 6.45) / 1.8;
          shockwave2.scale.setScalar(1 + p2 * 3.4);
          waveMat2.opacity = Math.max(0, (1 - p2) * 0.65);
        }
      } else {
        waveMat1.opacity = 0;
        waveMat2.opacity = 0;
      }

      const camZoom = easeInOutCubic((t - 4.8) / 3.4);
      camera.position.z = 7.6 - camZoom * 1.75;

      // ACT 4 (7.9s - 10.2s): The Light Turns On!
      const lightProg = easeInOutCubic((t - 7.9) / 1.9);
      bgUniforms.uLightOn.value = lightProg;
      starUniforms.uAlpha.value = 0.85 * (1 - lightProg * 0.75);
      ambient.intensity = 0.65 + lightProg * 1.15;
      keyLight.intensity = 1.4 + lightProg * 2.55;
      centerSpot.intensity = lightProg * 9.0;

      if (t >= 7.9 && t < 9.7) {
        setStageSafe('light');
      }

      // Fade in Orbital Filigree Halos + Starlight Gems once light illuminates
      haloMat1.opacity = lightProg * 0.45;
      haloMat2.opacity = lightProg * 0.38;
      halo1.rotation.z = t * 0.25;
      halo2.rotation.z = -t * 0.2;

      orbitSparkleMat.opacity = lightProg * 0.88;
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
      const liftProg = easeInOutCubic((t - 9.0) / 2.2);
      stageGroup.position.y = liftProg * (window.innerWidth < 640 ? 1.25 : 1.18);
      stageGroup.rotation.y = Math.sin(Math.max(0, t - 6.2) * 0.55) * 0.25;
      diamond.rotation.y = t * 1.35;

      // ACT 5 (9.7s+): Grand Celebration Burst (Sparkles + 3D Petals)
      if (t >= 9.7) {
        if (t < 11.9) setStageSafe('celebration');
        const burstAge = t - 9.7;
        const posAttr = burstGeo.attributes.position;
        for (let i = 0; i < burstCount; i += 1) {
          const v = burstVel[i];
          const px = posAttr.getX(i) + v.vx * delta * 0.52;
          const py = posAttr.getY(i) + (v.vy - burstAge * 0.42) * delta * 0.52;
          const pz = posAttr.getZ(i) + v.vz * delta * 0.52;
          posAttr.setXYZ(i, px, py, pz);
          v.vx *= 0.992;
          v.vz *= 0.992;
        }
        posAttr.needsUpdate = true;
        burstUniforms.uAlpha.value = Math.max(0.18, Math.min(1, 1.15 - burstAge * 0.08));

        petalMat.opacity = Math.max(0.25, Math.min(0.85, 1.1 - burstAge * 0.065));
        for (let i = 0; i < petalCount; i += 1) {
          const ps = petalStates[i];
          ps.x += ps.vx * delta * 0.42;
          ps.y += (ps.vy - burstAge * 0.55) * delta * 0.42;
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

      // ACT 6 (11.9s - 20.0s): Frosted Ivory Plaque & Couple Name Reveal
      if (t >= 11.9) {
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
      starGeo.dispose();
      starMat.dispose();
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

  const isDarkPhase = stage === 'bismillah' || stage === 'rings' || stage === 'meet';
  const stageText = (STAGE_LABELS[lang] || STAGE_LABELS.en)[stage];

  return (
    <motion.div
      key="webgl-movie-intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.0, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 overflow-hidden bg-[#120C0E]"
      role="dialog"
      aria-modal="true"
      aria-label={content.loaderLabel}
    >
      {/* Fullscreen 20-Second WebGL Cinema Canvas */}
      <div ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Subtle Letterbox Cinema Curtains (Soften & Open Once Light Turns On) */}
      <motion.div
        animate={{ height: isDarkPhase ? '44px' : '0px', opacity: isDarkPhase ? 0.88 : 0 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
        className="pointer-events-none fixed top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent"
      />
      <motion.div
        animate={{ height: isDarkPhase ? '44px' : '0px', opacity: isDarkPhase ? 0.88 : 0 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
        className="pointer-events-none fixed bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/80 to-transparent"
      />

      {/* Ornamental Stage Corner Brackets (Fade in cleanly on lit acts) */}
      <motion.div
        animate={{ opacity: isDarkPhase ? 0.25 : 0.7 }}
        transition={{ duration: 1.0 }}
        className="pointer-events-none fixed inset-3 sm:inset-5 z-10 rounded-3xl border border-mauve/25"
      />

      {/* Top Cinema HUD: Chapter Indicator (Left) + Language Switcher & Skip (Right) */}
      <div className="fixed top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 z-20 flex items-center justify-between gap-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.35 }}
            className={`hidden sm:inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] backdrop-blur-md transition-colors ${
              isDarkPhase
                ? 'border-white/20 bg-white/10 text-white/80'
                : 'border-mauve/40 bg-ivory-paper/80 text-mauve-deep'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
            <span>{stageText}</span>
          </motion.div>
        </AnimatePresence>

        <div className="ml-auto flex items-center gap-2">
          {/* Language Switcher right inside the Intro */}
          <div
            className={`inline-flex items-center rounded-full border p-0.5 text-[11px] font-medium backdrop-blur-md ${
              isDarkPhase
                ? 'border-white/25 bg-white/10 text-white/85'
                : 'border-mauve/45 bg-ivory-paper/85 text-ink-soft'
            }`}
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 transition-all ${
                lang === 'en'
                  ? isDarkPhase
                    ? 'bg-white text-[#1A1214] font-semibold'
                    : 'bg-mauve-deep text-ivory-paper font-semibold'
                  : 'hover:opacity-100 opacity-80'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`rounded-full px-2.5 py-1 transition-all ${
                lang === 'hi'
                  ? isDarkPhase
                    ? 'bg-white text-[#1A1214] font-semibold'
                    : 'bg-mauve-deep text-ivory-paper font-semibold'
                  : 'hover:opacity-100 opacity-80'
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            onClick={onComplete}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] backdrop-blur-md transition ${
              isDarkPhase
                ? 'border-white/30 bg-white/10 text-white/90 hover:bg-white/20'
                : 'border-mauve/45 bg-ivory-paper/85 text-ink hover:bg-mauve-deep hover:text-ivory-paper'
            }`}
          >
            {content.skipIntro} →
          </button>
        </div>
      </div>

      {/* Act 1: Sacred Bismillah Whisper on Starlight Dusk */}
      <AnimatePresence>
        {stage === 'bismillah' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.7 } }}
            transition={{ duration: 0.9 }}
            className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
          >
            <p className="font-arabic text-2xl sm:text-4xl text-[#F5DEC2]" dir="rtl" lang="ar">
              {content.bismillah}
            </p>
            <EditorialFlourish className="mt-3 text-[#E5C59A]" />
            <p className="mt-2 text-xs sm:text-sm tracking-[0.22em] uppercase text-white/75">
              {content.bismillahTranslation}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Act 5: Poetic Celebration Whisper right as Sparkles Burst */}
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

      {/* Act 6: Frosted Glass-Ivory Editorial Plaque & Couple Name Reveal */}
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
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.65 }}
                className="font-arabic text-xl sm:text-2xl text-mauve-deep"
                dir="rtl"
                lang="ar"
              >
                {content.bismillah}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.15em' }}
                animate={{ opacity: 1, letterSpacing: '0.26em' }}
                transition={{ delay: 0.3, duration: 0.85 }}
                className="mt-1.5 font-display text-[11px] sm:text-xs uppercase text-ink-soft"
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
                  transition={{ delay: 0.55, duration: 0.95, ease: 'easeOut' }}
                  className="inline-block"
                >
                  {content.couple.bride}
                </motion.span>{' '}
                <motion.span
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.15, duration: 0.65 }}
                  className="inline-block font-serif italic text-mauve-deep mx-1"
                >
                  &amp;
                </motion.span>{' '}
                <motion.span
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.5, duration: 0.95, ease: 'easeOut' }}
                  className="inline-block"
                >
                  {content.couple.groom}
                </motion.span>
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.3, duration: 0.85 }}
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
      <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-20 h-1 bg-black/15">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 20, ease: 'linear' }}
          style={{ transformOrigin: 'left' }}
          className="h-full w-full bg-gradient-to-r from-[#DFC17B] via-[#D9A79C] to-[#B48D86]"
        />
      </div>
    </motion.div>
  );
}
