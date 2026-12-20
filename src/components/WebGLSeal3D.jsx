import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D WebGL Medallion Crest for Save the Date Section
 * Sculpted champagne-gold & dusty-rose orbital medallion with floating micro-sparkles.
 */
export default function WebGLSeal3D({ className = '' }) {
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

    const width = mount.clientWidth || 120;
    const height = mount.clientHeight || 120;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 20);
    camera.position.set(0, 0, 4.4);

    scene.add(new THREE.AmbientLight('#FFF6EC', 1.4));
    const keyLight = new THREE.DirectionalLight('#FFEED9', 3.2);
    keyLight.position.set(2.5, 3.5, 4);
    scene.add(keyLight);

    const roseFill = new THREE.DirectionalLight('#E8ACA6', 2.0);
    roseFill.position.set(-3, -2, 2.5);
    scene.add(roseFill);

    const crest = new THREE.Group();
    scene.add(crest);

    const goldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#D5B170'),
      metalness: 0.9,
      roughness: 0.2,
    });
    const roseMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C8928B'),
      metalness: 0.85,
      roughness: 0.22,
    });

    // Outer scalloped-look dual bevel rings
    const outerGeo = new THREE.TorusGeometry(0.95, 0.06, 24, 72);
    crest.add(new THREE.Mesh(outerGeo, goldMat));

    const innerGeo = new THREE.TorusGeometry(0.76, 0.035, 20, 64);
    crest.add(new THREE.Mesh(innerGeo, roseMat));

    // Faceted centerpiece jewel
    const gemGeo = new THREE.OctahedronGeometry(0.36, 0);
    const gemMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFF8F3'),
      metalness: 0.1,
      roughness: 0.05,
      clearcoat: 1.0,
      reflectivity: 1.0,
      emissive: new THREE.Color('#F2D4CE'),
      emissiveIntensity: 0.28,
    });
    const gem = new THREE.Mesh(gemGeo, gemMat);
    crest.add(gem);

    // 8 Delicate Gold Beads around Crest Rim
    const beadGeo = new THREE.SphereGeometry(0.052, 12, 12);
    for (let i = 0; i < 8; i += 1) {
      const a = (i * Math.PI * 2) / 8;
      const bead = new THREE.Mesh(beadGeo, goldMat);
      bead.position.set(Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0.06);
      crest.add(bead);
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

      crest.rotation.y = Math.sin(t * 0.85) * 0.35 + pointerX * 0.22;
      crest.rotation.x = Math.cos(t * 0.65) * 0.18 + pointerY * 0.16;
      gem.rotation.y = t * 1.1;
      gem.rotation.z = t * 0.5;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      outerGeo.dispose();
      innerGeo.dispose();
      gemGeo.dispose();
      beadGeo.dispose();
      goldMat.dispose();
      roseMat.dispose();
      gemMat.dispose();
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
      className={`mx-auto h-24 w-24 sm:h-28 sm:w-28 select-none ${className}`}
    />
  );
}
