import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import * as THREE from 'three';
import { useLanguage } from '../context/LanguageContext';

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

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    float dist = length(uv);

    // Act 1-2: Velvet romantic twilight -> Act 3+: Radiant champagne-ivory light turns on
    vec3 duskCore = vec3(0.16, 0.10, 0.12);
    vec3 duskEdge = vec3(0.06, 0.04, 0.05);
    vec3 darkBg = mix(duskCore, duskEdge, smoothstep(0.0, 0.95, dist));

    // Warm lit stage palette (blush ivory + champagne glow)
    vec3 litCore = vec3(1.0, 0.975, 0.945);
    vec3 litMid = vec3(0.965, 0.905, 0.875);
    vec3 litEdge = vec3(0.915, 0.835, 0.805);
    vec3 litBg = mix(litCore, litMid, smoothstep(0.0, 0.55, dist));
    litBg = mix(litBg, litEdge, smoothstep(0.55, 1.15, dist));

    // Dramatic spotlight rays when the light turns on
    float angle = atan(uv.y, uv.x);
    float rays = 0.5 + 0.5 * sin(angle * 8.0 + uTime * 0.55) * cos(angle * 5.0 - uTime * 0.35);
    float centerBloom = exp(-dist * 2.8) * uLightOn;
    litBg += vec3(0.98, 0.88, 0.72) * (centerBloom * 0.22 + rays * exp(-dist * 1.9) * 0.09 * uLightOn);

    vec3 finalCol = mix(darkBg, litBg, uLightOn);
    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

const BURST_VERTEX = `
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  uniform float uAlpha;
  uniform float uPixelRatio;

  void main() {
    vColor = aColor;
    vAlpha = uAlpha;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mvPos.z, 1.0));
  }
`;

const BURST_FRAGMENT = `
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

/**
 * Movie-Style 3D WebGL Opening Sequence:
 * 1. Left Gold Ring & Right Rose-Gold Diamond Ring fly in from opposite sides
 * 2. Meet & interlock in the center with a light shockwave
 * 3. Warm spotlight / golden light turns on across the stage
 * 4. 3D celebration burst of golden sparkles & tumbling petals
 * 5. Couple names, Bismillah & Engagement Ceremony reveal before entering the card
 */
export default function WebGLIntro({ onComplete }) {
  const { lang, content } = useLanguage();
  const canvasRef = useRef(null);
  const [stage, setStage] = useState('rings'); // 'rings' | 'light' | 'celebration' | 'names'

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
    renderer.toneMappingExposure = 1.25;
    renderer.autoClear = false;
    container.appendChild(renderer.domElement);

    // Background Shader Scene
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

    // Main 3D Stage Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 7.2);

    // Dramatic Lights (ramp up when the light turns on!)
    const ambient = new THREE.AmbientLight('#FFEEDD', 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFF5DF', 1.4);
    keyLight.position.set(3, 5, 5);
    scene.add(keyLight);

    const roseRim = new THREE.DirectionalLight('#F5C0BA', 1.2);
    roseRim.position.set(-4, -2, 3);
    scene.add(roseRim);

    const centerSpot = new THREE.PointLight('#FFE7B8', 0, 18);
    centerSpot.position.set(0, 0.5, 2.8);
    scene.add(centerSpot);

    // Rings Parent Group (lifts slightly when names appear)
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const ringGeo = new THREE.TorusGeometry(0.76, 0.095, 32, 96);

    // Left Ring (Champagne Gold)
    const goldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#E3C37A'),
      metalness: 0.94,
      roughness: 0.14,
      emissive: new THREE.Color('#5A4016'),
      emissiveIntensity: 0.25,
    });
    const leftRing = new THREE.Mesh(ringGeo, goldMat);
    leftRing.position.set(-6.5, 0, 0);
    stageGroup.add(leftRing);

    // Right Ring (Rose Gold + Faceted Diamond Solitaire)
    const roseMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#DE9E95'),
      metalness: 0.92,
      roughness: 0.16,
      emissive: new THREE.Color('#522A25'),
      emissiveIntensity: 0.25,
    });
    const rightRing = new THREE.Mesh(ringGeo, roseMat);
    rightRing.position.set(6.5, 0, 0.06);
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
      emissiveIntensity: 0.45,
    });
    const diamond = new THREE.Mesh(diamondGeo, diamondMat);
    diamond.position.y = 0.11;
    diamond.scale.set(1.05, 0.85, 1.05);
    solitaireGroup.add(diamond);

    // Expanding Shockwave Light Halo on Meeting
    const waveGeo = new THREE.TorusGeometry(0.95, 0.02, 16, 80);
    const waveMat = new THREE.MeshBasicMaterial({
      color: '#FFF4D4',
      transparent: true,
      opacity: 0,
    });
    const shockwave = new THREE.Mesh(waveGeo, waveMat);
    stageGroup.add(shockwave);

    // 3D Celebration Sparkle Burst (240 particles)
    const burstCount = 240;
    const burstPos = new Float32Array(burstCount * 3);
    const burstVel = [];
    const burstSizes = new Float32Array(burstCount);
    const burstColors = new Float32Array(burstCount * 3);
    const burstPalette = [
      new THREE.Color('#FFE09E'),
      new THREE.Color('#F3B4AD'),
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#D5BCE0'),
    ];

    for (let i = 0; i < burstCount; i += 1) {
      burstPos[i * 3] = 0;
      burstPos[i * 3 + 1] = 0.4;
      burstPos[i * 3 + 2] = 0;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 1.4 + Math.random() * 3.6;
      burstVel.push({
        vx: Math.sin(phi) * Math.cos(theta) * speed,
        vy: Math.abs(Math.cos(phi)) * speed * 0.85 + 0.6,
        vz: Math.sin(phi) * Math.sin(theta) * speed * 0.7,
      });
      burstSizes[i] = 6 + Math.random() * 14;
      const col = burstPalette[i % burstPalette.length];
      burstColors[i * 3] = col.r;
      burstColors[i * 3 + 1] = col.g;
      burstColors[i * 3 + 2] = col.b;
    }

    const burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute('position', new THREE.BufferAttribute(burstPos, 3));
    burstGeo.setAttribute('aSize', new THREE.BufferAttribute(burstSizes, 1));
    burstGeo.setAttribute('aColor', new THREE.BufferAttribute(burstColors, 3));

    const burstUniforms = {
      uAlpha: { value: 0 },
      uPixelRatio: { value: pixelRatio },
    };
    const burstMat = new THREE.ShaderMaterial({
      vertexShader: BURST_VERTEX,
      fragmentShader: BURST_FRAGMENT,
      uniforms: burstUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const burstPoints = new THREE.Points(burstGeo, burstMat);
    scene.add(burstPoints);

    // 3D Celebration Tumbling Petals (44 petals)
    const petalCount = 44;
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
      const spd = 1.2 + Math.random() * 2.4;
      petalStates.push({
        x: 0,
        y: 0.4,
        z: (Math.random() - 0.5) * 0.6,
        vx: Math.cos(angle) * spd,
        vy: 1.4 + Math.random() * 2.2,
        vz: Math.sin(angle) * spd * 0.7,
        rx: Math.random() * 6,
        ry: Math.random() * 6,
        rz: Math.random() * 6,
        scale: 0.8 + Math.random() * 0.8,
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
    const TOTAL_DURATION = 7.4;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      bgUniforms.uTime.value = t;

      // ACT 1 (0.0s - 2.3s): Rings glide in from Left & Right
      const approach = easeOutCubic(t / 2.25);
      const isNarrow = window.innerWidth < 640;
      const spreadX = isNarrow ? 3.8 : 6.2;
      const meetX = 0.43;

      leftRing.position.x = -spreadX + (spreadX - meetX) * approach;
      rightRing.position.x = spreadX - (spreadX - meetX) * approach;

      leftRing.rotation.set(0.35, 0.42 + (1 - approach) * Math.PI * 1.4, -0.2);
      rightRing.rotation.set(-0.3, -0.45 - (1 - approach) * Math.PI * 1.4, 0.22);

      // ACT 2 (2.25s - 2.9s): Meet + Shockwave Halo + Camera Push-In
      if (t >= 2.2 && t < 3.4) {
        const waveP = (t - 2.2) / 1.2;
        shockwave.scale.setScalar(1 + waveP * 3.4);
        waveMat.opacity = Math.max(0, (1 - waveP) * 0.75);
      } else {
        waveMat.opacity = 0;
      }

      const camZoom = easeInOutCubic((t - 1.5) / 1.8);
      camera.position.z = 7.2 - camZoom * 1.5;

      // ACT 3 (2.75s - 3.65s): The Light Turns On!
      const lightProg = easeInOutCubic((t - 2.75) / 0.9);
      bgUniforms.uLightOn.value = lightProg;
      ambient.intensity = 0.65 + lightProg * 1.05;
      keyLight.intensity = 1.4 + lightProg * 2.4;
      centerSpot.intensity = lightProg * 8.5;

      if (t >= 2.75 && t < 3.55) {
        setStageSafe('light');
      }

      // Lift rings gently to frame couple names below
      const liftProg = easeInOutCubic((t - 3.2) / 1.0);
      stageGroup.position.y = liftProg * (isNarrow ? 1.15 : 1.05);
      stageGroup.rotation.y = Math.sin(Math.max(0, t - 2.3) * 0.75) * 0.22;
      diamond.rotation.y = t * 1.5;

      // ACT 4 (3.4s+): Celebration Sparkle Burst & Tumbling Petals
      if (t >= 3.4) {
        if (t < 4.1) setStageSafe('celebration');
        const burstAge = t - 3.4;
        const posAttr = burstGeo.attributes.position;
        for (let i = 0; i < burstCount; i += 1) {
          const v = burstVel[i];
          const px = posAttr.getX(i) + v.vx * delta * 0.85;
          const py = posAttr.getY(i) + (v.vy - burstAge * 1.1) * delta * 0.85;
          const pz = posAttr.getZ(i) + v.vz * delta * 0.85;
          posAttr.setXYZ(i, px, py, pz);
          v.vx *= 0.985;
          v.vz *= 0.985;
        }
        posAttr.needsUpdate = true;
        burstUniforms.uAlpha.value = Math.max(0, Math.min(1, 1.15 - burstAge * 0.28));

        petalMat.opacity = Math.max(0, Math.min(0.85, 1.05 - burstAge * 0.22));
        for (let i = 0; i < petalCount; i += 1) {
          const ps = petalStates[i];
          ps.x += ps.vx * delta * 0.75;
          ps.y += (ps.vy - burstAge * 1.45) * delta * 0.75;
          ps.z += ps.vz * delta * 0.75;
          ps.vx *= 0.985;
          ps.vz *= 0.985;
          dummy.position.set(ps.x, ps.y, ps.z);
          dummy.rotation.set(ps.rx + t * 1.4, ps.ry + t * 1.1, ps.rz + t * 0.8);
          dummy.scale.setScalar(ps.scale);
          dummy.updateMatrix();
          petalMesh.setMatrixAt(i, dummy.matrix);
        }
        petalMesh.instanceMatrix.needsUpdate = true;
      }

      // ACT 5 (3.95s+): Couple Name Reveal
      if (t >= 3.95) {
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
      ringGeo.dispose();
      goldMat.dispose();
      roseMat.dispose();
      bezelGeo.dispose();
      diamondGeo.dispose();
      diamondMat.dispose();
      waveGeo.dispose();
      waveMat.dispose();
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

  const showNames = stage === 'names';

  return (
    <motion.div
      key="webgl-movie-intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 overflow-hidden bg-[#120C0E]"
      role="dialog"
      aria-modal="true"
      aria-label={content.loaderLabel}
    >
      {/* Fullscreen WebGL Movie Canvas */}
      <div ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Top Skip Intro Control */}
      <button
        type="button"
        onClick={onComplete}
        className={`fixed top-5 right-5 z-20 rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] backdrop-blur-md transition ${
          stage === 'rings'
            ? 'border-white/30 bg-white/10 text-white/85 hover:bg-white/20'
            : 'border-mauve/45 bg-ivory-paper/80 text-ink hover:bg-mauve-deep hover:text-ivory-paper'
        }`}
      >
        {content.skipIntro} →
      </button>

      {/* Center Theatrical Title & Couple Name Overlay (Appears after Light + Celebration) */}
      <div className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-end pb-16 sm:pb-20 px-4 text-center">
        <AnimatePresence>
          {showNames && (
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.95, ease: 'easeOut' }}
              className="max-w-2xl"
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="font-arabic text-xl sm:text-2xl text-mauve-deep"
                dir="rtl"
                lang="ar"
              >
                {content.bismillah}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.15em' }}
                animate={{ opacity: 1, letterSpacing: '0.28em' }}
                transition={{ delay: 0.25, duration: 0.8 }}
                className="mt-2 font-display text-xs sm:text-sm uppercase text-ink-soft"
              >
                {content.event.title}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.9 }}
                className={`mt-3 font-serif font-semibold text-4xl sm:text-6xl leading-tight text-antique-gradient drop-shadow-sm ${
                  lang === 'hi' ? 'not-italic' : 'italic'
                }`}
              >
                {content.couple.bride}{' '}
                <span className="font-serif italic text-mauve-deep">&amp;</span>{' '}
                {content.couple.groom}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="mt-3 font-display text-xs sm:text-sm uppercase tracking-[0.22em] text-ink"
              >
                {content.event.fullDateDisplay} • {content.venue.name}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
