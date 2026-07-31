"use client";

import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, RoundedBox, Environment, Text } from "@react-three/drei";
import * as THREE from "three";

/**
 * 360° Interactive 3D Unboxing Box Viewport
 * Ribbon untying and magnetic lid lift animations
 */

function GiftBox({ isOpen, lidAngle }: { isOpen: boolean; lidAngle: number }) {
  const boxRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Mesh>(null);
  const ribbonRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (boxRef.current) {
      boxRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
    if (lidRef.current) {
      lidRef.current.rotation.x = THREE.MathUtils.lerp(
        lidRef.current.rotation.x,
        isOpen ? -Math.PI / 2.5 : 0,
        0.05
      );
    }
    if (ribbonRef.current) {
      const ribbonScale = isOpen ? 0.01 : 1;
      ribbonRef.current.scale.set(
        THREE.MathUtils.lerp(ribbonRef.current.scale.x, ribbonScale, 0.05),
        THREE.MathUtils.lerp(ribbonRef.current.scale.y, ribbonScale, 0.05),
        1
      );
    }
  });

  return (
    <group ref={boxRef}>
      {/* Box base */}
      <RoundedBox args={[2.5, 1.2, 2]} radius={0.05} smoothness={4} position={[0, -0.6, 0]}>
        <meshStandardMaterial color="#0E0C1C" roughness={0.4} metalness={0.3} />
      </RoundedBox>

      {/* Box lid */}
      <group position={[0, 0, -1]} ref={lidRef as unknown as React.RefObject<THREE.Group>}>
        <RoundedBox args={[2.6, 0.3, 2.1]} radius={0.05} smoothness={4} position={[0, 0.15, 1]}>
          <meshStandardMaterial color="#0B0914" roughness={0.3} metalness={0.5} />
        </RoundedBox>
      </group>

      {/* Gold ribbon horizontal */}
      <mesh position={[0, 0.01, 0]}>
        <boxGeometry args={[2.52, 0.08, 0.15]} />
        <meshStandardMaterial color="#E6C587" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Gold ribbon vertical */}
      <mesh position={[0, 0.01, 0]} ref={ribbonRef}>
        <boxGeometry args={[0.15, 0.08, 2.02]} />
        <meshStandardMaterial color="#E6C587" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Ribbon bow */}
      <group position={[0, 0.15, 0]} ref={ribbonRef}>
        <mesh position={[-0.12, 0.05, 0]} rotation={[0, 0, 0.3]}>
          <torusGeometry args={[0.1, 0.03, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#E6C587" roughness={0.2} metalness={0.8} />
        </mesh>
        <mesh position={[0.12, 0.05, 0]} rotation={[0, 0, -0.3]}>
          <torusGeometry args={[0.1, 0.03, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#E6C587" roughness={0.2} metalness={0.8} />
        </mesh>
      </group>

      {/* Inner tissue paper (visible when open) */}
      {isOpen && (
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[2.3, 0.05, 1.8]} />
          <meshStandardMaterial color="#E8E4F0" roughness={0.8} transparent opacity={0.6} />
        </mesh>
      )}

      {/* "ZNY" brand text on front face */}
      <Text
        position={[0, -0.6, 1.01]}
        fontSize={0.25}
        color="#E6C587"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/playfairdisplay/v30/nuFiD-vYSZviVYUb_rj3ij__anPXDTnogkk7yRZrPA.woff2"
      >
        ZNY
      </Text>
    </group>
  );
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#302352" wireframe />
    </mesh>
  );
}

export default function UnboxingViewport3D() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="glass rounded-3xl p-6 md:p-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* 3D Viewport */}
        <div className="flex-1 aspect-square lg:aspect-auto lg:h-[450px] rounded-2xl overflow-hidden bg-gradient-to-b from-[var(--zny-indigo)] to-[var(--zny-obsidian)] relative">
          <Canvas camera={{ position: [3, 2.5, 4], fov: 40 }}>
            <ambientLight intensity={0.3} />
            <directionalLight position={[5, 8, 5]} intensity={1} castShadow />
            <spotLight position={[-3, 5, 3]} angle={0.4} penumbra={1} intensity={0.6} color="#E6C587" />
            <pointLight position={[0, -2, 3]} intensity={0.3} color="#7C3AED" />
            <Suspense fallback={<LoadingFallback />}>
              <GiftBox isOpen={isOpen} lidAngle={0} />
              <Environment preset="studio" />
            </Suspense>
            <OrbitControls
              enableZoom={true}
              enablePan={false}
              minDistance={3}
              maxDistance={8}
              minPolarAngle={Math.PI / 6}
              maxPolarAngle={Math.PI / 2.2}
            />
          </Canvas>
          <div className="absolute bottom-4 left-4 text-xs text-[var(--zny-text-muted)] glass px-3 py-1.5 rounded-full">
            Drag to orbit • Scroll to zoom
          </div>
        </div>

        {/* Controls */}
        <div className="lg:w-72 space-y-6">
          <h3 className="font-display text-xl text-[var(--zny-silk)]">
            Interactive Unboxing
          </h3>
          <p className="text-sm text-[var(--zny-text-muted)] leading-relaxed">
            Experience the magnetic lid lift and ribbon untying sequence. Our packaging architects design every element for maximum emotional impact.
          </p>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`w-full px-6 py-4 rounded-xl font-semibold text-sm transition-all duration-500 ${
              isOpen
                ? "bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] shadow-xl shadow-[var(--zny-gold)]/20"
                : "glass border border-[var(--zny-gold)]/30 text-[var(--zny-gold)] hover:bg-[var(--zny-gold)]/10"
            }`}
          >
            {isOpen ? " Close Box" : " Open & Reveal"}
          </button>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-[var(--zny-text-secondary)]">
              <div className="w-2 h-2 rounded-full bg-[var(--zny-gold)]" />
              <span>Magnetic lid mechanism</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[var(--zny-text-secondary)]">
              <div className="w-2 h-2 rounded-full bg-[var(--zny-gold)]" />
              <span>Satin ribbon untying</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[var(--zny-text-secondary)]">
              <div className="w-2 h-2 rounded-full bg-[var(--zny-gold)]" />
              <span>Custom tissue paper</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[var(--zny-text-secondary)]">
              <div className="w-2 h-2 rounded-full bg-[var(--zny-gold)]" />
              <span>Brand debossed logo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
