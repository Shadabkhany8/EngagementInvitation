import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SILK_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const SILK_FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform vec2 uResolution;

  // Smooth organic wave field for flowing satin-silk folds
  float waveField(vec2 p, float t) {
    float w = 0.0;
    w += sin(p.x * 2.4 + t * 0.45 + sin(p.y * 1.8 - t * 0.3));
    w += 0.55 * cos(p.y * 3.1 - t * 0.35 + sin(p.x * 2.2 + t * 0.25));
    w += 0.35 * sin((p.x + p.y) * 3.8 + t * 0.5);
    return w / 1.9;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    vec2 mouseOffset = (uMouse - 0.5) * 0.25;

    float t = uTime * 0.55;
    vec2 p = uv + mouseOffset + vec2(0.0, uScroll * 0.35);

    float f1 = waveField(p * 1.15, t);
    float f2 = waveField(p * 1.75 + vec2(f1 * 0.45, -f1 * 0.35), t * 0.85);
    float silk = 0.5 + 0.5 * sin(f2 * 2.2 + 0.6);

    // Luxury blush-ivory, dusty rose-quartz, and warm champagne palette
    vec3 ivoryBase = vec3(0.985, 0.958, 0.942);
    vec3 blushSilk = vec3(0.955, 0.895, 0.875);
    vec3 champagneGlow = vec3(0.945, 0.885, 0.805);
    vec3 sageWhisper = vec3(0.910, 0.932, 0.915);

    vec3 col = mix(ivoryBase, blushSilk, smoothstep(0.15, 0.85, silk));
    col = mix(col, champagneGlow, 0.35 * smoothstep(0.45, 0.95, f1 * 0.5 + 0.5));
    col = mix(col, sageWhisper, 0.16 * smoothstep(0.2, 0.9, sin(p.x * 1.5 - p.y * 1.2 + t * 0.3) * 0.5 + 0.5));

    // Soft radial vignette & cursor specular warmth
    float distMouse = length(uv - mouseOffset * 1.4);
    float cursorGlow = exp(-distMouse * 2.2) * 0.065;
    col += vec3(0.96, 0.88, 0.78) * cursorGlow;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const PARTICLE_VERTEX_SHADER = `
  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  uniform float uTime;
  uniform float uPixelRatio;

  void main() {
    vColor = aColor;
    vec3 pos = position;
    pos.y += sin(uTime * 0.35 + aPhase) * 0.25;
    pos.x += cos(uTime * 0.28 + aPhase * 1.3) * 0.18;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0));
    vAlpha = 0.35 + 0.4 * (0.5 + 0.5 * sin(uTime * 1.2 + aPhase * 2.0));
  }
`;

const PARTICLE_FRAGMENT_SHADER = `
  precision mediump float;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float glow = pow(1.0 - dist * 2.0, 2.2);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`;

/**
 * Full-Viewport Interactive WebGL Silk Shader + 3D Bokeh Particle Canvas
 */
export default function WebGLBackdrop() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    let frameId;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    // 1. Background Shader Scene
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const silkUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    };

    const bgGeo = new THREE.PlaneGeometry(2, 2);
    const bgMat = new THREE.ShaderMaterial({
      vertexShader: SILK_VERTEX_SHADER,
      fragmentShader: SILK_FRAGMENT_SHADER,
      uniforms: silkUniforms,
      depthWrite: false,
      depthTest: false,
    });
    bgScene.add(new THREE.Mesh(bgGeo, bgMat));

    // 2. 3D Bokeh & Champagne Dust Particle Scene
    const pScene = new THREE.Scene();
    const pCamera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      40
    );
    pCamera.position.z = 8;

    const count = 160;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#D5AF7A'), // champagne gold
      new THREE.Color('#DDA6A0'), // blush rose
      new THREE.Color('#FFFFFF'), // pearl highlight
      new THREE.Color('#C4B1D0'), // soft lavender tint
    ];

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      scales[i] = 4 + Math.random() * 14;
      phases[i] = Math.random() * Math.PI * 2;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    pGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    pGeo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    const pUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
    };

    const pMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      uniforms: pUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const particlePoints = new THREE.Points(pGeo, pMat);
    pScene.add(particlePoints);

    // Smooth pointer & scroll tracking
    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const currentMouse = new THREE.Vector2(0.5, 0.5);
    let targetScroll = 0;
    let currentScroll = 0;

    const onPointerMove = (e) => {
      targetMouse.x = e.clientX / Math.max(window.innerWidth, 1);
      targetMouse.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      targetScroll = window.scrollY / maxScroll;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      renderer.setSize(w, h);
      silkUniforms.uResolution.value.set(w, h);
      pCamera.aspect = w / h;
      pCamera.updateProjectionMatrix();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    renderer.autoClear = false;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentMouse.lerp(targetMouse, 0.045);
      currentScroll += (targetScroll - currentScroll) * 0.05;

      silkUniforms.uTime.value = elapsed;
      silkUniforms.uMouse.value.copy(currentMouse);
      silkUniforms.uScroll.value = currentScroll;

      pUniforms.uTime.value = elapsed;
      pCamera.position.x = (currentMouse.x - 0.5) * 0.85;
      pCamera.position.y = (currentMouse.y - 0.5) * 0.55 - currentScroll * 1.4;
      pCamera.lookAt(0, -currentScroll * 1.4, 0);

      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(pScene, pCamera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      bgGeo.dispose();
      bgMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
