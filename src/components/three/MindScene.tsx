import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface MindSceneProps {
  theme?: 'dark' | 'light';
  className?: string;
}

export const MindScene: React.FC<MindSceneProps> = ({ theme = 'dark', className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollRef = useRef({ y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 24;

    // Create central geometric topology & particle field
    const isDark = theme === 'dark';
    const primaryColor = isDark ? 0xd88939 : 0xb86716; // Amber
    const secondaryColor = isDark ? 0x618bc3 : 0x366099; // Muted Blue
    const tertiaryColor = isDark ? 0x8e78ca : 0x6650a3; // Violet

    // 1. Central Icosahedron Wireframe Sphere
    const icoGeometry = new THREE.IcosahedronGeometry(6.5, 2);
    const icoWireframe = new THREE.WireframeGeometry(icoGeometry);
    const icoMaterial = new THREE.LineBasicMaterial({
      color: primaryColor,
      transparent: true,
      opacity: isDark ? 0.22 : 0.18,
    });
    const icoMesh = new THREE.LineSegments(icoWireframe, icoMaterial);
    scene.add(icoMesh);

    // 2. Inner Complex Polyhedron
    const innerGeo = new THREE.OctahedronGeometry(4.2, 1);
    const innerWire = new THREE.WireframeGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: secondaryColor,
      transparent: true,
      opacity: isDark ? 0.35 : 0.25,
    });
    const innerMesh = new THREE.LineSegments(innerWire, innerMat);
    scene.add(innerMesh);

    // 3. Orbiting Neural Ring
    const torusGeo = new THREE.TorusGeometry(8.8, 0.05, 16, 100);
    const torusMat = new THREE.MeshBasicMaterial({
      color: tertiaryColor,
      transparent: true,
      opacity: isDark ? 0.25 : 0.2,
    });
    const torusMesh = new THREE.Mesh(torusGeo, torusMat);
    torusMesh.rotation.x = Math.PI / 3;
    scene.add(torusMesh);

    // 4. Particle Constellation
    const particleCount = 280;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const c1 = new THREE.Color(primaryColor);
    const c2 = new THREE.Color(secondaryColor);
    const c3 = new THREE.Color(tertiaryColor);

    for (let i = 0; i < particleCount; i++) {
      const radius = 5.5 + Math.random() * 8.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const chosenColor = Math.random() > 0.6 ? c1 : (Math.random() > 0.5 ? c2 : c3);
      colors[i * 3] = chosenColor.r;
      colors[i * 3 + 1] = chosenColor.g;
      colors[i * 3 + 2] = chosenColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      transparent: true,
      opacity: isDark ? 0.75 : 0.6,
      blending: THREE.NormalBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interaction handlers
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseRef.current.targetX = (e.clientX / innerWidth - 0.5) * 2;
      mouseRef.current.targetY = (e.clientY / innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollRef.current.y = window.scrollY;
    };

    const handleResize = () => {
      if (!container || !renderer) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const scrollFactor = scrollRef.current.y * 0.001;

      // Rotate structures
      icoMesh.rotation.y = elapsedTime * 0.08 + scrollFactor;
      icoMesh.rotation.x = elapsedTime * 0.04 + mouseRef.current.y * 0.3;
      icoMesh.rotation.z = mouseRef.current.x * 0.2;

      innerMesh.rotation.y = -elapsedTime * 0.12 - scrollFactor * 0.5;
      innerMesh.rotation.x = -elapsedTime * 0.06;

      torusMesh.rotation.z = elapsedTime * 0.05;
      torusMesh.rotation.y = Math.PI / 4 + mouseRef.current.x * 0.2;

      particles.rotation.y = elapsedTime * 0.03 + mouseRef.current.x * 0.15;
      particles.rotation.x = mouseRef.current.y * 0.15;

      // Subtle camera parallax
      camera.position.x = mouseRef.current.x * 2.5;
      camera.position.y = -mouseRef.current.y * 2.5;
      camera.lookAt(0, 0, 0);

      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      if (container && renderer && renderer.domElement) {
        container.removeChild(renderer.domElement);
        renderer.dispose();
      }

      icoGeometry.dispose();
      icoMaterial.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
};
