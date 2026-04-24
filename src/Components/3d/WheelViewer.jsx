import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { Suspense, useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import './JeepViewer.css';

const IS_MOBILE = typeof window !== 'undefined' && window.innerWidth < 768;

const NUM_SPOKES = 5;
const SPOKE_ANGLES = Array.from({ length: NUM_SPOKES }, (_, i) => (i / NUM_SPOKES) * Math.PI * 2);

function WheelMesh({ scale }) {
  const groupRef = useRef();

  useFrame((_state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.z -= delta * 0.35;
  });

  return (
    <group ref={groupRef} scale={[scale, scale, scale]}>
      {/* Tire — dark rubber torus, default XY plane */}
      <mesh>
        <torusGeometry args={[0.5, 0.19, 24, 80]} />
        <meshStandardMaterial color="#111111" roughness={0.88} metalness={0.0} />
      </mesh>

      {/* Tire sidewall tread lines */}
      <mesh>
        <torusGeometry args={[0.5, 0.195, 4, 80]} />
        <meshStandardMaterial color="#1c1c1c" roughness={0.9} wireframe />
      </mesh>

      {/* Rim face — cylinder rotated to face camera (+Z) */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.14, 48]} />
        <meshStandardMaterial color="#c8c8c8" metalness={0.95} roughness={0.08} />
      </mesh>

      {/* Rim inner barrel */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.31, 0.31, 0.30, 48, 1, true]} />
        <meshStandardMaterial color="#888" metalness={0.9} roughness={0.25} side={THREE.BackSide} />
      </mesh>

      {/* Spokes */}
      {SPOKE_ANGLES.map((angle, i) => (
        <mesh key={i} rotation={[0, 0, angle]}>
          <boxGeometry args={[0.068, 0.6, 0.11]} />
          <meshStandardMaterial color="#b0b0b0" metalness={0.92} roughness={0.12} />
        </mesh>
      ))}

      {/* Center hub cap */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.18, 24]} />
        <meshStandardMaterial color="#FF7A1A" metalness={0.85} roughness={0.15} />
      </mesh>
    </group>
  );
}

export default function WheelViewer({ size = 17, height = '420px' }) {
  const containerRef = useRef();
  const [activated, setActivated] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Map 15–26" → Three.js scale 0.65–1.20
  const wheelScale = 0.65 + ((size - 15) / (26 - 15)) * 0.55;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) setActivated(true);
      },
      { threshold: 0, rootMargin: '200px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (IS_MOBILE) {
    return (
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-secondary, #141519)',
          border: '1px dashed rgba(255,122,26,0.2)',
          borderRadius: 8,
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 11,
          letterSpacing: '1.5px',
          color: 'rgba(255,122,26,0.5)',
          textTransform: 'uppercase',
        }}
      >
        3D preview on desktop
      </div>
    );
  }

  return (
    <div ref={containerRef} style={{ width: '100%', height, position: 'relative' }}>
      {!activated && (
        <div className="jeep-viewer__loader">LOADING</div>
      )}

      {activated && (
        <Canvas
          camera={{ position: [0, 0, 2.8], fov: 38 }}
          dpr={[1, 2]}
          frameloop={isVisible ? 'always' : 'demand'}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ background: 'transparent' }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.45} />

            {/* Key — warm from upper-right */}
            <directionalLight position={[5, 6, 5]} intensity={2.5} color="#FFE5B4" castShadow />

            {/* Fill — cool blue left */}
            <directionalLight position={[-5, 3, 3]} intensity={1.0} color="#A0B4C8" />

            {/* Rim — amber from behind */}
            <directionalLight position={[0, 2, -6]} intensity={3.0} color="#FF7A1A" />

            <WheelMesh scale={wheelScale} />

            <ContactShadows
              position={[0, -0.75, 0]}
              opacity={0.35}
              scale={4}
              blur={2.5}
              far={2}
            />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
