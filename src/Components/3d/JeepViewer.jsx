import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, ContactShadows } from '@react-three/drei';
import { Suspense, useRef, useEffect, useState, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import './JeepViewer.css';

gsap.registerPlugin(ScrollTrigger);

// Preload the GLB once — all viewers share the cached data
useGLTF.preload('/models/jeep_wrangler_rubicon.glb');

const IS_MOBILE = typeof window !== 'undefined' && window.innerWidth < 768;

/* ─────────────────────────────────────────────────────────────
   CamoNetMesh — textured sphere at spare-wheel position
─────────────────────────────────────────────────────────────── */
function CamoNetMesh({ textureUrl }) {
  const [tex, setTex] = useState(null);

  useEffect(() => {
    if (!textureUrl) return;
    let cancelled = false;
    const loader = new THREE.TextureLoader();
    loader.load(
      textureUrl,
      (t) => {
        if (cancelled) { t.dispose(); return; }
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(3, 3);
        setTex(t);
      },
      undefined,
      () => { /* silently ignore missing file */ },
    );
    return () => { cancelled = true; };
  }, [textureUrl]);

  return (
    <mesh position={[-2.2, -0.3, 0]} rotation={[0, Math.PI / 2, 0]}>
      <sphereGeometry args={[0.55, 32, 32]} />
      <meshStandardMaterial
        map={tex}
        color={tex ? '#ffffff' : '#3a4a30'}
        roughness={0.9}
        metalness={0.05}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}

/* ─────────────────────────────────────────────────────────────
   JeepScene — lives inside the R3F Canvas context
─────────────────────────────────────────────────────────────── */
function JeepScene({
  initialPosition,
  initialRotation,
  initialScale,
  autoRotate,
  autoRotateSpeed,
  scrollAnimation,
  sectionId,
  bodyColor,
  netTexture,
  showNet,
  wheelScale,
}) {
  const groupRef = useRef();
  const { scene } = useGLTF('/models/jeep_wrangler_rubicon.glb');

  /*
   * Clone + auto-normalize the model so it always appears at a
   * consistent, car-sized scale regardless of the GLB's internal units.
   * Target: longest bounding-box dimension = 4 THREE.js units.
   */
  const { normalizedScene, normScale } = useMemo(() => {
    // Deep clone so each viewer is independent
    const c = scene.clone();
    c.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        // Ensure smooth normals aren't lost after clone
        if (child.geometry) child.geometry.computeVertexNormals();
      }
    });

    // Compute bounding box of the raw clone
    const rawBox = new THREE.Box3().setFromObject(c);
    const rawSize = rawBox.getSize(new THREE.Vector3());
    const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z);

    // Derive normalizing scale (avoid divide-by-zero)
    const ns = maxDim > 0.001 ? 4 / maxDim : 1;

    // Apply normalizing scale directly to the cloned scene root
    c.scale.setScalar(ns);

    // Re-compute bounds after scaling, then center X/Z and sit bottom at y = 0
    const scaledBox = new THREE.Box3().setFromObject(c);
    const center = scaledBox.getCenter(new THREE.Vector3());
    c.position.set(-center.x, -scaledBox.min.y, -center.z);

    return { normalizedScene: c, normScale: ns };
  }, [scene]);

  // ── Body color — clone materials and tint body meshes ───────────────
  const clonedMatsRef = useRef([]);

  useEffect(() => {
    if (!bodyColor || !normalizedScene) return;

    clonedMatsRef.current.forEach(m => m.dispose());
    clonedMatsRef.current = [];

    const EXCLUDED = ['wheel', 'tyre', 'tire', 'glass', 'window', 'light', 'lamp', 'chrome', 'mirror'];

    normalizedScene.traverse((child) => {
      if (!child.isMesh) return;
      const name = (child.name || '').toLowerCase();
      if (EXCLUDED.some(k => name.includes(k))) return;

      const applyColor = (mat) => {
        const m = mat.clone();
        m.color = new THREE.Color(bodyColor);
        m.metalness = 0.65;
        m.roughness = 0.38;
        m.needsUpdate = true;
        clonedMatsRef.current.push(m);
        return m;
      };

      child.material = Array.isArray(child.material)
        ? child.material.map(applyColor)
        : applyColor(child.material);
    });
  }, [bodyColor, normalizedScene]);

  // ── Wheel scale ──────────────────────────────────────────────────────
  useEffect(() => {
    if (!normalizedScene || wheelScale == null) return;
    const WHEEL_KEYS = ['wheel', 'tyre', 'tire'];
    normalizedScene.traverse((child) => {
      if (!child.isMesh) return;
      const name = (child.name || '').toLowerCase();
      if (WHEEL_KEYS.some(k => name.includes(k))) {
        child.scale.setScalar(wheelScale);
      }
    });
  }, [wheelScale, normalizedScene]);

  // ── Cleanup cloned materials on unmount ──────────────────────────────
  useEffect(() => () => { clonedMatsRef.current.forEach(m => m.dispose()); }, []);

  // ── GSAP scroll animation (e.g. CamoNet slow rotation) ──────────────
  // Keep a ref so changing accentColor / terrain doesn't recreate the timeline
  const scrollAnimRef = useRef(scrollAnimation);
  useEffect(() => { scrollAnimRef.current = scrollAnimation; }, [scrollAnimation]);

  useEffect(() => {
    const anim = scrollAnimRef.current;
    if (!anim || !sectionId || !groupRef.current) return;

    const triggerEl = document.getElementById(sectionId);
    if (!triggerEl) return;

    const group = groupRef.current;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerEl,
        start: anim.start ?? 'top top',
        end: anim.end ?? 'bottom bottom',
        scrub: 1.5,
        invalidateOnRefresh: true,
      },
    });

    if (anim.toRotation) {
      tl.to(group.rotation, {
        x: anim.toRotation[0],
        y: anim.toRotation[1],
        z: anim.toRotation[2],
        ease: 'none',
      }, 0);
    }

    if (anim.toPosition) {
      tl.to(group.position, {
        x: anim.toPosition[0],
        y: anim.toPosition[1],
        z: anim.toPosition[2],
        ease: 'none',
      }, 0);
    }

    if (anim.toScale !== undefined) {
      tl.to(group.scale, {
        x: anim.toScale,
        y: anim.toScale,
        z: anim.toScale,
        ease: 'none',
      }, 0);
    }

    // Refresh AFTER timeline is built so start/end offsets are correct
    const t = setTimeout(() => ScrollTrigger.refresh(), 150);

    return () => {
      clearTimeout(t);
      tl.kill();
    };
  // Only depends on sectionId — scrollAnimation values read from ref
  }, [sectionId]);

  // ── Per-frame: auto-rotate + subtle float ────────────────────────────
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (autoRotate && !scrollAnimation) {
      groupRef.current.rotation.y += delta * autoRotateSpeed;
    }

    // Gentle bob — skip for scroll-driven sections to avoid fighting GSAP
    if (!scrollAnimation) {
      groupRef.current.position.y =
        initialPosition[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.04;
    }
  });

  return (
    <group
      ref={groupRef}
      position={initialPosition}
      rotation={initialRotation}
      scale={initialScale}   /* user scale — multiplies on top of normScale baked into normalizedScene */
    >
      <primitive object={normalizedScene} />
      {showNet && netTexture && <CamoNetMesh textureUrl={netTexture} />}
    </group>
  );
}

/* ─────────────────────────────────────────────────────────────
   JeepViewer — the public component used in every section
─────────────────────────────────────────────────────────────── */
const JeepViewer = ({
  cameraPosition  = [5, 2, 7],
  cameraFov       = 32,
  initialPosition = [0, 0, 0],
  initialRotation = [0, 0.8, 0],
  initialScale    = 1,
  autoRotate      = true,
  autoRotateSpeed = 0.25,
  showShadow      = true,
  scrollAnimation = null,
  sectionId       = null,
  className       = '',
  accentColor     = '#FF7A1A',
  bodyColor       = null,
  netTexture      = null,
  showNet         = false,
  wheelScale      = 1,
}) => {
  const containerRef = useRef();
  const [activated,  setActivated]  = useState(false);
  const [isVisible,  setIsVisible]  = useState(false);

  // Lazy Canvas activation — create WebGL context only when visible
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) setActivated(true);
      },
      { threshold: 0, rootMargin: '200px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (IS_MOBILE) {
    return (
      <div ref={containerRef} className={`jeep-viewer jeep-viewer--mobile ${className}`}>
        <div className="jeep-viewer__mobile-fallback">
          <span className="jeep-viewer__mobile-text">3D preview on desktop</span>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`jeep-viewer ${className}`}>
      {!activated && <div className="jeep-viewer__loader">LOADING</div>}

      {activated && (
        <Canvas
          shadows
          camera={{ position: cameraPosition, fov: cameraFov }}
          dpr={[1, 2]}
          frameloop={isVisible ? 'always' : 'demand'}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ background: 'transparent' }}
        >
          <Suspense fallback={null}>
            {/* ── Cinematic 3-point lighting ── */}
            <ambientLight intensity={0.5} />

            {/* Key — warm amber-white from upper right */}
            <directionalLight
              position={[5, 8, 5]}
              intensity={2.2}
              color="#FFE5B4"
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />

            {/* Fill — cool blue from left */}
            <directionalLight position={[-6, 4, 3]} intensity={1} color="#A0B4C8" />

            {/* Rim — terrain-matched from behind */}
            <directionalLight position={[0, 3, -8]} intensity={3.5} color={accentColor} />

            {/* Accent point — front-right glow */}
            <pointLight position={[3, 2, 4]} intensity={0.8} color={accentColor} />

            <JeepScene
              initialPosition={initialPosition}
              initialRotation={initialRotation}
              initialScale={initialScale}
              autoRotate={autoRotate}
              autoRotateSpeed={autoRotateSpeed}
              scrollAnimation={scrollAnimation}
              sectionId={sectionId}
              bodyColor={bodyColor}
              netTexture={netTexture}
              showNet={showNet}
              wheelScale={wheelScale}
            />

            {showShadow && (
              <ContactShadows
                position={[0, initialPosition[1] - 0.05, 0]}
                opacity={0.45}
                scale={12}
                blur={3}
                far={5}
              />
            )}
          </Suspense>
        </Canvas>
      )}
    </div>
  );
};

export default JeepViewer;
