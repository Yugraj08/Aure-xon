'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createCrossbarFreeAShape(): THREE.Shape {
  const shape = new THREE.Shape();
  // Outer A silhouette (crossbar-free)
  shape.moveTo(0, 1.35);
  shape.lineTo(1.08, -1.15);
  shape.lineTo(0.62, -1.15);
  shape.lineTo(0, 0.34);
  shape.lineTo(-0.62, -1.15);
  shape.lineTo(-1.08, -1.15);
  shape.closePath();
  return shape;
}

function createStarSpriteTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 248, 238, 1)');
  grad.addColorStop(0.28, 'rgba(229, 195, 156, 0.72)');
  grad.addColorStop(1, 'rgba(229, 195, 156, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  // Crisp 4-point star flare
  ctx.fillStyle = '#FFF8EE';
  ctx.beginPath();
  ctx.moveTo(32, 6);
  ctx.lineTo(35, 29);
  ctx.lineTo(58, 32);
  ctx.lineTo(35, 35);
  ctx.lineTo(32, 58);
  ctx.lineTo(29, 35);
  ctx.lineTo(6, 32);
  ctx.lineTo(29, 29);
  ctx.closePath();
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function HeroOrbitalScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const disposables: {
      geometries: THREE.BufferGeometry[];
      materials: THREE.Material[];
      textures: THREE.Texture[];
    } = {
      geometries: [],
      materials: [],
      textures: [],
    };

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      50
    );
    camera.position.set(0, 0, 6.4);

    // Lighting tailored for obsidian specular highlights and warm champagne-gold reflections
    const ambientLight = new THREE.AmbientLight(0x1f1a15, 1.1);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff8ee, 2.2);
    keyLight.position.set(4.5, 4.2, 4.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe5c39c, 2.8);
    rimLight.position.set(-3.5, -2.5, 2.8);
    scene.add(rimLight);

    const bronzeBackLight = new THREE.PointLight(0xb8895a, 4.0, 12);
    bronzeBackLight.position.set(1.5, -1.8, -2.2);
    scene.add(bronzeBackLight);

    // Root sculptural group positioned asymmetrically on the right half
    const orbitalGroup = new THREE.Group();
    scene.add(orbitalGroup);

    // 1. Sleek Dark Obsidian Sculptural Core (crossbar-free A monolith + precision facet rim)
    const aShape = createCrossbarFreeAShape();
    const coreGeometry = new THREE.ExtrudeGeometry(aShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.045,
      bevelThickness: 0.045,
    });
    coreGeometry.center();
    disposables.geometries.push(coreGeometry);

    const obsidianMaterial = new THREE.MeshStandardMaterial({
      color: 0x0b0a09,
      roughness: 0.18,
      metalness: 0.88,
    });
    disposables.materials.push(obsidianMaterial);

    const obsidianCore = new THREE.Mesh(coreGeometry, obsidianMaterial);
    obsidianCore.rotation.set(0.06, -0.22, 0.02);
    orbitalGroup.add(obsidianCore);

    // 2. Sweeping Tilted Brushed Champagne-Gold Orbital Ring
    const primaryTorusGeo = new THREE.TorusGeometry(1.75, 0.032, 24, 140);
    disposables.geometries.push(primaryTorusGeo);

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xe5c39c,
      emissive: 0xb8895a,
      emissiveIntensity: 0.26,
      metalness: 0.92,
      roughness: 0.22,
    });
    disposables.materials.push(goldMaterial);

    const primaryRing = new THREE.Mesh(primaryTorusGeo, goldMaterial);
    primaryRing.scale.set(1.18, 0.56, 1.0);
    primaryRing.rotation.set(0.45, -0.28, 0.48);
    orbitalGroup.add(primaryRing);

    const hairlineTorusGeo = new THREE.TorusGeometry(2.15, 0.008, 12, 140);
    disposables.geometries.push(hairlineTorusGeo);

    const hairlineMaterial = new THREE.MeshStandardMaterial({
      color: 0xb8895a,
      emissive: 0xb8895a,
      emissiveIntensity: 0.16,
      metalness: 0.85,
      roughness: 0.3,
      transparent: true,
      opacity: 0.55,
    });
    disposables.materials.push(hairlineMaterial);

    const secondaryRing = new THREE.Mesh(hairlineTorusGeo, hairlineMaterial);
    secondaryRing.scale.set(1.12, 0.72, 1.0);
    secondaryRing.rotation.set(-0.32, 0.24, 0.36);
    orbitalGroup.add(secondaryRing);

    // 3. Orbiting Warm Starlight Glint (#FFF8EE point light + star sprite)
    const starPivot = new THREE.Group();
    starPivot.rotation.set(0.45, -0.28, 0.48);
    orbitalGroup.add(starPivot);

    const starLight = new THREE.PointLight(0xfff8ee, 3.8, 7.5);
    starLight.position.set(1.75 * 1.18, 0, 0);
    starPivot.add(starLight);

    const starTexture = createStarSpriteTexture();
    if (starTexture) {
      disposables.textures.push(starTexture);
      const spriteMat = new THREE.SpriteMaterial({
        map: starTexture,
        color: 0xfff8ee,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      disposables.materials.push(spriteMat);
      const starSprite = new THREE.Sprite(spriteMat);
      starSprite.scale.set(0.42, 0.42, 0.42);
      starSprite.position.copy(starLight.position);
      starPivot.add(starSprite);
    }

    // 4. Sparse Fine Gold Dust Particles
    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 1.6 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.75;
      positions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      positions[i * 3 + 1] = radius * Math.sin(phi);
      positions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    disposables.geometries.push(particlesGeo);

    const particlesMat = new THREE.PointsMaterial({
      color: 0xe5c39c,
      size: 0.015,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    });
    disposables.materials.push(particlesMat);

    const dustField = new THREE.Points(particlesGeo, particlesMat);
    orbitalGroup.add(dustField);

    const applyResponsivePlacement = () => {
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);

      if (width >= 1024) {
        orbitalGroup.position.set(1.72, 0.04, 0);
        orbitalGroup.scale.setScalar(1.0);
      } else if (width >= 768) {
        orbitalGroup.position.set(1.15, 0.08, 0);
        orbitalGroup.scale.setScalar(0.84);
      } else {
        orbitalGroup.position.set(0.35, 0.45, -0.4);
        orbitalGroup.scale.setScalar(0.68);
      }
    };

    applyResponsivePlacement();

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      targetMouseX = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -((event.clientY / window.innerHeight) * 2 - 1);
    };

    const resizeObserver = new ResizeObserver(() => {
      applyResponsivePlacement();
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return () => {
        resizeObserver.disconnect();
        disposables.geometries.forEach((geo) => geo.dispose());
        disposables.materials.forEach((mat) => mat.dispose());
        disposables.textures.forEach((tex) => tex.dispose());
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId: number | null = null;
    let isHeroVisible = true;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (!isHeroVisible) {
        rafId = null;
        return;
      }

      const elapsed = clock.getElapsedTime();
      const scrollProgress = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));

      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      orbitalGroup.rotation.y = currentMouseX * 0.24 + scrollProgress * 0.42;
      orbitalGroup.rotation.x = currentMouseY * 0.14 - scrollProgress * 0.16;

      obsidianCore.rotation.y = -0.22 + Math.sin(elapsed * 0.45) * 0.08;
      secondaryRing.rotation.z = 0.36 + elapsed * 0.06;
      dustField.rotation.y = elapsed * 0.025;

      // Orbit the starlight glint along the primary elliptical path
      const orbitAngle = elapsed * 0.55;
      const rx = 1.75 * 1.18;
      const ry = 1.75 * 0.56;
      starLight.position.set(Math.cos(orbitAngle) * rx, Math.sin(orbitAngle) * ry, 0.06);
      if (starPivot.children[1]) {
        starPivot.children[1].position.copy(starLight.position);
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId === null && isHeroVisible) {
        clock.start();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isHeroVisible = entry.isIntersecting;
        if (isHeroVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    startLoop();

    return () => {
      stopLoop();
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      disposables.geometries.forEach((geo) => geo.dispose());
      disposables.materials.forEach((mat) => mat.dispose());
      disposables.textures.forEach((tex) => tex.dispose());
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
      className="absolute inset-0 z-0 pointer-events-none"
    />
  );
}

export default HeroOrbitalScene;
