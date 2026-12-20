import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D WebGL Interlocking Engagement Rings, Diamond Solitaire & Orbital Filigree Halo
 */
export default function WebGLRings3D({ className = '' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let renderer;
    let frameId;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const width = mount.clientWidth || 220;
    const height = mount.clientHeight || 124;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.set(0, 0.18, 5.4);

    // Studio Lighting Rig
    scene.add(new THREE.AmbientLight('#FFF7EE', 1.45));

    const keyLight = new THREE.DirectionalLight('#FFF5E0', 3.6);
    keyLight.position.set(3.5, 4.5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#F4C6C2', 2.2);
    fillLight.position.set(-4, -1.5, 3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight('#FFE7B8', 5.5, 14);
    rimLight.position.set(0, 2.8, -2.5);
    scene.add(rimLight);

    const shimmerLight = new THREE.PointLight('#FFFFFF', 4.5, 10);
    shimmerLight.position.set(1.5, 1.5, 3);
    scene.add(shimmerLight);

    // Main Assembly Group
    const ringsGroup = new THREE.Group();
    scene.add(ringsGroup);

    // Champagne Gold Ring
    const goldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#DEC07C'),
      metalness: 0.94,
      roughness: 0.14,
    });
    const ringGeo = new THREE.TorusGeometry(0.8, 0.1, 32, 96);
    const goldRing = new THREE.Mesh(ringGeo, goldMat);
    goldRing.position.set(-0.46, -0.05, 0);
    goldRing.rotation.set(0.38, 0.42, -0.2);
    ringsGroup.add(goldRing);

    // Rose Gold Ring
    const roseMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#DA9D95'),
      metalness: 0.92,
      roughness: 0.16,
    });
    const roseRing = new THREE.Mesh(ringGeo, roseMat);
    roseRing.position.set(0.46, 0.02, 0.05);
    roseRing.rotation.set(-0.32, -0.45, 0.22);
    ringsGroup.add(roseRing);

    // Solitaire Crown + Faceted Diamond
    const solitaireMount = new THREE.Group();
    solitaireMount.position.set(0, 0.9, 0);
    roseRing.add(solitaireMount);

    const bezelGeo = new THREE.CylinderGeometry(0.15, 0.09, 0.12, 8);
    solitaireMount.add(new THREE.Mesh(bezelGeo, goldMat));

    const diamondGeo = new THREE.OctahedronGeometry(0.22, 0);
    const diamondMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      metalness: 0.08,
      roughness: 0.03,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
      emissive: new THREE.Color('#FFF1E2'),
      emissiveIntensity: 0.34,
    });
    const diamond = new THREE.Mesh(diamondGeo, diamondMat);
    diamond.position.y = 0.12;
    diamond.scale.set(1.06, 0.85, 1.06);
    solitaireMount.add(diamond);

    // Outer Thin Filigree Orbital Halo Rings
    const haloGeo1 = new THREE.TorusGeometry(1.55, 0.012, 16, 100);
    const haloMat1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#C9A56B'),
      transparent: true,
      opacity: 0.48,
    });
    const halo1 = new THREE.Mesh(haloGeo1, haloMat1);
    halo1.rotation.set(1.15, 0.25, 0.1);
    ringsGroup.add(halo1);

    const haloGeo2 = new THREE.TorusGeometry(1.38, 0.01, 16, 100);
    const haloMat2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#C9958E'),
      transparent: true,
      opacity: 0.42,
    });
    const halo2 = new THREE.Mesh(haloGeo2, haloMat2);
    halo2.rotation.set(-1.1, -0.35, 0.2);
    ringsGroup.add(halo2);

    // Orbiting Starlight Sparkles around Rings
    const sparkleGeo = new THREE.OctahedronGeometry(0.042, 0);
    const sparkleMat = new THREE.MeshBasicMaterial({
      color: '#FFFDF7',
      transparent: true,
      opacity: 0.9,
    });
    const sparkles = [];
    for (let i = 0; i < 6; i += 1) {
      const sp = new THREE.Mesh(sparkleGeo, sparkleMat);
      ringsGroup.add(sp);
      sparkles.push({ mesh: sp, angle: (i * Math.PI * 2) / 6, radius: 1.48, speed: 0.55 + (i % 3) * 0.18 });
    }

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e) => {
      const rect = mount.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      ringsGroup.rotation.y = Math.sin(t * 0.7) * 0.3 + pointerX * 0.28;
      ringsGroup.rotation.x = Math.cos(t * 0.55) * 0.14 + pointerY * 0.18;
      ringsGroup.position.y = Math.sin(t * 1.45) * 0.06;

      halo1.rotation.z = t * 0.28;
      halo2.rotation.z = -t * 0.22;
      diamond.rotation.y = t * 1.35;

      sparkles.forEach((s, idx) => {
        const a = s.angle + t * s.speed;
        s.mesh.position.set(
          Math.cos(a) * s.radius,
          Math.sin(a * 1.3) * 0.55,
          Math.sin(a) * s.radius * 0.6
        );
        const pulse = 0.55 + 0.45 * Math.sin(t * 3.0 + idx);
        s.mesh.scale.setScalar(pulse);
      });

      shimmerLight.position.x = Math.cos(t * 1.6) * 2.5;
      shimmerLight.position.y = Math.sin(t * 1.2) * 1.8 + 1.0;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      ringGeo.dispose();
      goldMat.dispose();
      roseMat.dispose();
      bezelGeo.dispose();
      diamondGeo.dispose();
      diamondMat.dispose();
      haloGeo1.dispose();
      haloMat1.dispose();
      haloGeo2.dispose();
      haloMat2.dispose();
      sparkleGeo.dispose();
      sparkleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`mx-auto h-28 w-52 sm:h-32 sm:w-60 select-none ${className}`}
    />
  );
}
