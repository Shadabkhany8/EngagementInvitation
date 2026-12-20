import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D WebGL Interlocking Engagement Rings & Faceted Diamond Solitaire
 * Rendered in real-time Three.js PBR metallic materials with 3-point studio lighting.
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

    const width = mount.clientWidth || 180;
    const height = mount.clientHeight || 105;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.set(0, 0.25, 5.2);

    // Studio Lighting Rig for Metallic Reflections
    const ambient = new THREE.AmbientLight('#FFF5EB', 1.4);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFF6E3', 3.4);
    keyLight.position.set(3.5, 4.5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#F4C6C2', 2.0);
    fillLight.position.set(-4, -1.5, 3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight('#FFE7B8', 5, 14);
    rimLight.position.set(0, 2.8, -2.5);
    scene.add(rimLight);

    const shimmerLight = new THREE.PointLight('#FFFFFF', 4, 10);
    shimmerLight.position.set(1.5, 1.5, 3);
    scene.add(shimmerLight);

    // Group holding both interlocking rings
    const ringsGroup = new THREE.Group();
    scene.add(ringsGroup);

    // Champagne Gold Ring
    const goldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#D9B46F'),
      metalness: 0.92,
      roughness: 0.16,
    });
    const ringGeo = new THREE.TorusGeometry(0.82, 0.105, 32, 96);
    const goldRing = new THREE.Mesh(ringGeo, goldMat);
    goldRing.position.set(-0.46, -0.05, 0);
    goldRing.rotation.set(0.38, 0.42, -0.2);
    ringsGroup.add(goldRing);

    // Rose Gold Ring with Diamond Solitaire
    const roseMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#D79A92'),
      metalness: 0.9,
      roughness: 0.18,
    });
    const roseRing = new THREE.Mesh(ringGeo, roseMat);
    roseRing.position.set(0.46, 0.02, 0.05);
    roseRing.rotation.set(-0.32, -0.45, 0.22);
    ringsGroup.add(roseRing);

    // Solitaire Crown + Faceted Diamond mounted on Rose Gold Ring
    const solitaireMount = new THREE.Group();
    solitaireMount.position.set(0, 0.93, 0);
    roseRing.add(solitaireMount);

    const bezelGeo = new THREE.CylinderGeometry(0.15, 0.09, 0.12, 8);
    const bezelMesh = new THREE.Mesh(bezelGeo, goldMat);
    solitaireMount.add(bezelMesh);

    const diamondGeo = new THREE.OctahedronGeometry(0.22, 0);
    const diamondMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      metalness: 0.08,
      roughness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 1.0,
      emissive: new THREE.Color('#F8E7D8'),
      emissiveIntensity: 0.28,
    });
    const diamond = new THREE.Mesh(diamondGeo, diamondMat);
    diamond.position.y = 0.12;
    diamond.scale.set(1.05, 0.85, 1.05);
    solitaireMount.add(diamond);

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

      ringsGroup.rotation.y = Math.sin(t * 0.7) * 0.28 + pointerX * 0.22;
      ringsGroup.rotation.x = Math.cos(t * 0.55) * 0.12 + pointerY * 0.15;
      ringsGroup.position.y = Math.sin(t * 1.4) * 0.06;

      diamond.rotation.y = t * 1.2;
      shimmerLight.position.x = Math.cos(t * 1.5) * 2.5;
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
      className={`mx-auto h-24 w-44 sm:h-28 sm:w-48 select-none ${className}`}
    />
  );
}
