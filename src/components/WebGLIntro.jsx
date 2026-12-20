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

    // Velvet starlight twilight before the light turns on
    vec3 duskCore = vec3(0.16, 0.095, 0.12);
    vec3 duskEdge = vec3(0.055, 0.035, 0.048);
    vec3 darkBg = mix(duskCore, duskEdge, smoothstep(0.0, 1.0, dist));

    // Warm radiant blush-ivory & champagne stage once the light turns on
    vec3 litCore = vec3(1.0, 0.978, 0.95);
    vec3 litMid = vec3(0.965, 0.905, 0.875);
    vec3 litEdge = vec3(0.915, 0.835, 0.805);
    vec3 litBg = mix(litCore, litMid, smoothstep(0.0, 0.55, dist));
    litBg = mix(litBg, litEdge, smoothstep(0.55, 1.15, dist));

    // Volumetric rotating golden sunbeams when spotlight illuminates
    float angle = atan(uv.y, uv.x);
    float rays = 0.5 + 0.5 * sin(angle * 10.0 + uTime * 0.42) * cos(angle * 6.0 - uTime * 0.28);
    float centerBloom = exp(-dist * 2.4) * uLightOn;
    litBg += vec3(0.98, 0.88, 0.72) * (centerBloom * 0.26 + rays * exp(-dist * 1.7) * 0.11 * uLightOn);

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

/**
 * 20-Second Movie-Style 3D WebGL Opening Sequence:
 * Act 1 (0.0s - 2.6s)  : Starlit twilight & Bismillah opening
 * Act 2 (2.2s - 6.2s)  : Left Gold Ring & Right Rose-Gold Diamond Ring glide in with sparkle trails
 * Act 3 (6.2s - 8.2s)  : Rings meet & interlock at center with dual expanding light shockwaves
 * Act 4 (8.0s - 10.2s) : Golden spotlight & stage lights turn on + orbital filigree halos appear
 * Act 5 (9.8s - 14.5s) : Celebration burst (360 3D sparkles + 70 tumbling petals) + poetic subtitle
 * Act 6 (12.0s - 20.0s): Couple names sweep in & linger with venue/date before dissolving to main card
 */
export default function WebGLIntro({ onComplete }) {
  const { lang, content } = useLanguage();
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
    renderer.toneMappingExposure = 1.28;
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

    const ambient = new THREE.AmbientLight('#FFEEDD', 0.6);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFF5DF', 1.35);
    keyLight.position.set(3, 5, 5);
    scene.add(keyLight);

    const roseRim = new THREE.DirectionalLight('#F5C0BA', 1.2);
    roseRim.position.set(-4, -2, 3);
    scene.add(roseRim);

    const centerSpot = new THREE.PointLight('#FFE7B8', 0, 20);
    centerSpot.position.set(0, 0.5, 3.0);
    scene.add(centerSpot);

    // Starlight Dusk Field (visible during dark acts 1-3, softens when lights turn on)
    const starCount = 190;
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

    // Left Ring (Champagne Gold)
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

    // Right Ring (Rose Gold + Faceted Diamond Solitaire)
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
      emissiveIntensity: 0.45,
    });
    const diamond = new THREE.Mesh(diamondGeo, diamondMat);
    diamond.position.y = 0.11;
    diamond.scale.set(1.05, 0.85, 1.05);
    solitaireGroup.add(diamond);

    // Dual Expanding Shockwave Halos when Rings Meet
    const waveGeo = new THREE.TorusGeometry(0.95, 0.022, 16, 84);
    const waveMat1 = new THREE.MeshBasicMaterial({ color: '#FFEEC8', transparent: true, opacity: 0 });
    const waveMat2 = new THREE.MeshBasicMaterial({ color: '#F3B7B0', transparent: true, opacity: 0 });
    const shockwave1 = new THREE.Mesh(waveGeo, waveMat1);
    const shockwave2 = new THREE.Mesh(waveGeo, waveMat2);
    stageGroup.add(shockwave1, shockwave2);

    // Orbital Filigree Halos (fade in after the light turns on)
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
      const speed = 1.2 + Math.random() * 3.8;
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

    // 3D Celebration Tumbling Petals (70 petals)
    const petalCount = 70;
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
      burstUniforms.uTime.value = t;

      // ACT 1 (0.0s - 2.3s): Starlit twilight + Bismillah
      if (t < 2.2) {
        setStageSafe('bismillah');
      }

      // ACT 2 (2.2s - 6.2s): Left & Right Rings glide in gracefully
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
      ambient.intensity = 0.6 + lightProg * 1.15;
      keyLight.intensity = 1.35 + lightProg * 2.55;
      centerSpot.intensity = lightProg * 9.0;

      if (t >= 7.9 && t < 9.7) {
        setStageSafe('light');
      }

      // Fade in Orbital Filigree Halos once light illuminates
      haloMat1.opacity = lightProg * 0.45;
      haloMat2.opacity = lightProg * 0.38;
      halo1.rotation.z = t * 0.25;
      halo2.rotation.z = -t * 0.2;

      // Gently lift rings upward to frame the celebration & name reveal
      const liftProg = easeInOutCubic((t - 9.0) / 2.2);
      stageGroup.position.y = liftProg * (window.innerWidth < 640 ? 1.15 : 1.05);
      stageGroup.rotation.y = Math.sin(Math.max(0, t - 6.2) * 0.55) * 0.25;
      diamond.rotation.y = t * 1.35;

      // ACT 5 (9.7s+): Grand Celebration Burst (Sparkles + 3D Petals)
      if (t >= 9.7) {
        if (t < 11.9) setStageSafe('celebration');
        const burstAge = t - 9.7;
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
        burstUniforms.uAlpha.value = Math.max(0, Math.min(1, 1.15 - burstAge * 0.11));

        petalMat.opacity = Math.max(0, Math.min(0.85, 1.1 - burstAge * 0.09));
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

      // ACT 6 (11.9s - 20.0s): Couple Name Display & Venue Finale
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
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onComplete]);

  const isDarkPhase = stage === 'bismillah' || stage === 'rings' || stage === 'meet';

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

      {/* Top Skip Intro Control */}
      <button
        type="button"
        onClick={onComplete}
        className={`fixed top-5 right-5 z-20 rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] backdrop-blur-md transition ${
          isDarkPhase
            ? 'border-white/30 bg-white/10 text-white/85 hover:bg-white/20'
            : 'border-mauve/45 bg-ivory-paper/85 text-ink hover:bg-mauve-deep hover:text-ivory-paper'
        }`}
      >
        {content.skipIntro} →
      </button>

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
            <p className="mt-2 text-xs sm:text-sm tracking-[0.22em] uppercase text-white/70">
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
            className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-end pb-24 sm:pb-28 px-4 text-center"
          >
            <p className="font-serif italic text-2xl sm:text-3xl text-mauve-deep">
              {content.introSubtitle}
            </p>
            <p className="mt-1.5 font-display text-xs sm:text-sm uppercase tracking-[0.3em] text-ink-soft">
              {content.event.title}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Act 6: Grand Name Display & Venue Reveal */}
      <div className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-end pb-14 sm:pb-20 px-4 text-center">
        <AnimatePresence>
          {stage === 'names' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.7 }}
                className="font-arabic text-xl sm:text-2xl text-mauve-deep"
                dir="rtl"
                lang="ar"
              >
                {content.bismillah}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.15em' }}
                animate={{ opacity: 1, letterSpacing: '0.28em' }}
                transition={{ delay: 0.35, duration: 0.9 }}
                className="mt-2 font-display text-xs sm:text-sm uppercase text-ink-soft"
              >
                {content.event.title}
              </motion.p>

              <h1
                className={`mt-3 font-serif font-semibold text-4xl sm:text-6xl leading-tight text-antique-gradient drop-shadow-sm ${
                  lang === 'hi' ? 'not-italic' : 'italic'
                }`}
              >
                <motion.span
                  initial={{ opacity: 0, x: -36 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6, duration: 1.0, ease: 'easeOut' }}
                  className="inline-block"
                >
                  {content.couple.bride}
                </motion.span>{' '}
                <motion.span
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.25, duration: 0.7 }}
                  className="inline-block font-serif italic text-mauve-deep mx-1"
                >
                  &amp;
                </motion.span>{' '}
                <motion.span
                  initial={{ opacity: 0, x: 36 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.65, duration: 1.0, ease: 'easeOut' }}
                  className="inline-block"
                >
                  {content.couple.groom}
                </motion.span>
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.55, duration: 0.9 }}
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
