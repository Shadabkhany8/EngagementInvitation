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
  uniform float uMouseEnergy;
  uniform float uScroll;
  uniform vec2 uResolution;

  float waveField(vec2 p, float t) {
    float w = 0.0;
    w += sin(p.x * 2.3 + t * 0.48 + sin(p.y * 1.9 - t * 0.32));
    w += 0.55 * cos(p.y * 3.0 - t * 0.36 + sin(p.x * 2.1 + t * 0.28));
    w += 0.35 * sin((p.x + p.y) * 3.6 + t * 0.52);
    return w / 1.9;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    vec2 mousePos = (uMouse - 0.5) * aspect;

    float t = uTime * 0.52;
    vec2 p = uv + (uMouse - 0.5) * 0.22 + vec2(0.0, uScroll * 0.45);

    float f1 = waveField(p * 1.15, t);
    float f2 = waveField(p * 1.85 + vec2(f1 * 0.45, -f1 * 0.35), t * 0.88);
    float silk = 0.5 + 0.5 * sin(f2 * 2.35 + 0.55);

    // Scroll-reactive editorial color blends
    vec3 ivoryBase = vec3(0.988, 0.962, 0.946);
    vec3 blushSilk = mix(vec3(0.955, 0.892, 0.872), vec3(0.935, 0.875, 0.885), uScroll);
    vec3 champagneGlow = vec3(0.952, 0.894, 0.808);
    vec3 sageWhisper = vec3(0.905, 0.932, 0.914);

    vec3 col = mix(ivoryBase, blushSilk, smoothstep(0.14, 0.86, silk));
    col = mix(col, champagneGlow, 0.36 * smoothstep(0.42, 0.96, f1 * 0.5 + 0.5));
    col = mix(
      col,
      sageWhisper,
      (0.14 + 0.12 * uScroll) * smoothstep(0.22, 0.92, sin(p.x * 1.45 - p.y * 1.25 + t * 0.32) * 0.5 + 0.5)
    );

    // Interactive cursor luminescence + gentle water-silk ripple
    float distMouse = length(uv - mousePos);
    float cursorHalo = exp(-distMouse * 2.1) * (0.065 + 0.085 * uMouseEnergy);
    float ripple = sin(distMouse * 18.0 - uTime * 3.6) * exp(-distMouse * 3.4) * 0.018 * uMouseEnergy;
    col += vec3(0.97, 0.87, 0.74) * (cursorHalo + ripple);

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
    pos.y += sin(uTime * 0.4 + aPhase) * 0.32;
    pos.x += cos(uTime * 0.3 + aPhase * 1.3) * 0.22;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (20.0 / max(-mvPosition.z, 1.0));
    vAlpha = 0.38 + 0.45 * (0.5 + 0.5 * sin(uTime * 1.35 + aPhase * 2.0));
  }
`;

const PARTICLE_FRAGMENT_SHADER = `
  precision mediump float;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float glow = pow(1.0 - dist * 2.0, 2.0);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`;

/**
 * Creates a curved 3D organic rose-petal BufferGeometry for InstancedMesh tumbling.
 */
function createPetalGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.14);
  shape.bezierCurveTo(0.11, -0.06, 0.13, 0.08, 0, 0.16);
  shape.bezierCurveTo(-0.13, 0.08, -0.11, -0.06, 0, -0.14);

  const geo = new THREE.ShapeGeometry(shape, 10);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // Gentle cup curvature so light catches the petal edge
    pos.setZ(i, (x * x * 1.4 - y * y * 0.6) * 0.45);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Full-Viewport Interactive WebGL Silk Aurora Shader, 3D Bokeh Dust, & 3D Tumbling Rose Petals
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

    // 1. Background Silk Shader Scene
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const silkUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseEnergy: { value: 0 },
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

    // 2. 3D Bokeh + Instanced Tumbling Rose Petals Scene
    const scene3D = new THREE.Scene();
    const camera3D = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      40
    );
    camera3D.position.z = 8.5;

    const ambient3D = new THREE.AmbientLight('#FFF8F2', 1.7);
    scene3D.add(ambient3D);
    const dirLight3D = new THREE.DirectionalLight('#FFEAD4', 1.4);
    dirLight3D.position.set(4, 6, 5);
    scene3D.add(dirLight3D);

    // Soft Glowing Bokeh Particles
    const bokehCount = 175;
    const positions = new Float32Array(bokehCount * 3);
    const scales = new Float32Array(bokehCount);
    const phases = new Float32Array(bokehCount);
    const colors = new Float32Array(bokehCount * 3);

    const palette = [
      new THREE.Color('#D5AF7A'),
      new THREE.Color('#DDA6A0'),
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#C4B1D0'),
    ];

    for (let i = 0; i < bokehCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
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

    scene3D.add(new THREE.Points(pGeo, pMat));

    // 3D Instanced Tumbling Watercolor Petals
    const petalCount = 34;
    const petalGeo = createPetalGeometry();
    const petalMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.55,
      metalness: 0.08,
      transparent: true,
      opacity: 0.68,
      side: THREE.DoubleSide,
    });
    const petalMesh = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    scene3D.add(petalMesh);

    const petalData = [];
    const petalColors = [
      new THREE.Color('#F2C5C0'),
      new THREE.Color('#E8CEAA'),
      new THREE.Color('#DFCEE7'),
      new THREE.Color('#F9E4DF'),
    ];
    const dummy = new THREE.Object3D();

    for (let i = 0; i < petalCount; i += 1) {
      petalData.push({
        x: (Math.random() - 0.5) * 14,
        y: (Math.random() - 0.5) * 11,
        z: (Math.random() - 0.5) * 4.5,
        speedY: 0.22 + Math.random() * 0.28,
        swayFreq: 0.6 + Math.random() * 0.9,
        swayAmp: 0.28 + Math.random() * 0.35,
        rotSpeedX: (Math.random() - 0.5) * 0.9,
        rotSpeedY: (Math.random() - 0.5) * 1.1,
        rotSpeedZ: (Math.random() - 0.5) * 0.7,
        phase: Math.random() * Math.PI * 2,
        scale: 0.7 + Math.random() * 0.75,
      });
      petalMesh.setColorAt(i, petalColors[i % petalColors.length]);
    }
    if (petalMesh.instanceColor) petalMesh.instanceColor.needsUpdate = true;

    // Pointer & scroll state
    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const currentMouse = new THREE.Vector2(0.5, 0.5);
    let mouseEnergy = 0;
    let targetScroll = 0;
    let currentScroll = 0;

    const onPointerMove = (e) => {
      targetMouse.x = e.clientX / Math.max(window.innerWidth, 1);
      targetMouse.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
      mouseEnergy = 1.0;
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
      camera3D.aspect = w / h;
      camera3D.updateProjectionMatrix();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    renderer.autoClear = false;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      currentMouse.lerp(targetMouse, 0.05);
      mouseEnergy *= 0.96;
      currentScroll += (targetScroll - currentScroll) * 0.05;

      silkUniforms.uTime.value = elapsed;
      silkUniforms.uMouse.value.copy(currentMouse);
      silkUniforms.uMouseEnergy.value = mouseEnergy;
      silkUniforms.uScroll.value = currentScroll;

      pUniforms.uTime.value = elapsed;

      // Update 3D tumbling petals
      for (let i = 0; i < petalCount; i += 1) {
        const pd = petalData[i];
        pd.y -= pd.speedY * delta;
        if (pd.y < -6.2) pd.y = 6.2;

        const swayX = Math.sin(elapsed * pd.swayFreq + pd.phase) * pd.swayAmp;
        dummy.position.set(pd.x + swayX, pd.y - currentScroll * 1.1, pd.z);
        dummy.rotation.set(
          elapsed * pd.rotSpeedX + pd.phase,
          elapsed * pd.rotSpeedY,
          elapsed * pd.rotSpeedZ
        );
        dummy.scale.setScalar(pd.scale);
        dummy.updateMatrix();
        petalMesh.setMatrixAt(i, dummy.matrix);
      }
      petalMesh.instanceMatrix.needsUpdate = true;

      camera3D.position.x = (currentMouse.x - 0.5) * 0.95;
      camera3D.position.y = (currentMouse.y - 0.5) * 0.65 - currentScroll * 1.3;
      camera3D.lookAt(0, -currentScroll * 1.3, 0);

      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(scene3D, camera3D);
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
      petalGeo.dispose();
      petalMat.dispose();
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
