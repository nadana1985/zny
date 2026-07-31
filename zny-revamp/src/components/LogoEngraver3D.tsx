"use client";

import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, RoundedBox, Environment } from "@react-three/drei";
import * as THREE from "three";

/**
 * Real-Time 3D Logo Engraver & Embossing Engine
 * Interactive 3D preview of branded products (powerbanks, bottles, hoodies)
 */

const products = [
  { id: "powerbank", name: "Power Bank", emoji: "", color: "#1a1a2e", accent: "#E6C587" },
  { id: "bottle", name: "Insulated Bottle", emoji: "", color: "#0E0C1C", accent: "#C9A96E" },
  { id: "hoodie", name: "Premium Hoodie", emoji: "", color: "#302352", accent: "#E8E4F0" },
  { id: "notebook", name: "Leather Journal", emoji: "", color: "#2d1810", accent: "#E6C587" },
];

function EngravedProduct({
  product,
  logoText,
  engravingStyle,
}: {
  product: typeof products[0];
  logoText: string;
  engravingStyle: "laser" | "foil" | "emboss";
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15 + state.clock.elapsedTime * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  const getEngravingColor = () => {
    switch (engravingStyle) {
      case "laser": return "#E6C587";
      case "foil": return "#C9A96E";
      case "emboss": return "#d4d4d4";
      default: return "#E6C587";
    }
  };

  return (
    <group ref={meshRef}>
      {/* Product body */}
      <RoundedBox args={[2, 1.2, 0.8]} radius={0.1} smoothness={4}>
        <meshStandardMaterial
          color={product.color}
          roughness={0.3}
          metalness={0.7}
        />
      </RoundedBox>

      {/* Engraved logo plane */}
      <mesh position={[0, 0, 0.41]}>
        <planeGeometry args={[1.4, 0.6]} />
        <meshStandardMaterial
          color={getEngravingColor()}
          roughness={engravingStyle === "foil" ? 0.1 : 0.6}
          metalness={engravingStyle === "foil" ? 0.9 : 0.3}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Logo text */}
      <Text
        position={[0, 0, 0.42]}
        fontSize={0.2}
        color={engravingStyle === "emboss" ? "#ffffff" : product.color}
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/playfairdisplay/v30/nuFiD-vYSZviVYUb_rj3ij__anPXDTnogkk7yRZrPA.woff2"
      >
        {logoText || "YOUR LOGO"}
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

export default function LogoEngraver3D() {
  const [selectedProduct, setSelectedProduct] = useState(0);
  const [logoText, setLogoText] = useState("YOUR LOGO");
  const [engravingStyle, setEngravingStyle] = useState<"laser" | "foil" | "emboss">("laser");

  return (
    <div className="glass rounded-3xl p-6 md:p-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* 3D Viewer */}
        <div className="flex-1 aspect-square lg:aspect-auto lg:h-[400px] rounded-2xl overflow-hidden bg-[var(--zny-indigo)] relative">
          <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 5, 5]} intensity={1} />
            <spotLight position={[-5, 5, 5]} angle={0.3} penumbra={1} intensity={0.5} color="#E6C587" />
            <Suspense fallback={<LoadingFallback />}>
              <EngravedProduct
                product={products[selectedProduct]}
                logoText={logoText}
                engravingStyle={engravingStyle}
              />
              <Environment preset="studio" />
            </Suspense>
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 1.5}
            />
          </Canvas>
          <div className="absolute bottom-4 left-4 text-xs text-[var(--zny-text-muted)] glass px-3 py-1.5 rounded-full">
            Drag to rotate • Scroll to zoom
          </div>
        </div>

        {/* Controls */}
        <div className="lg:w-72 space-y-6">
          {/* Product selector */}
          <div>
            <label className="text-sm text-[var(--zny-text-secondary)] mb-2 block">Product</label>
            <div className="grid grid-cols-2 gap-2">
              {products.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedProduct(i)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm transition-all duration-300 ${
                    i === selectedProduct
                      ? "border-[var(--zny-gold)]/40 bg-[var(--zny-gold)]/10 text-[var(--zny-gold)]"
                      : "border border-white/10 text-[var(--zny-text-muted)] hover:border-[var(--zny-gold)]/20"
                  }`}
                >
                  <span>{p.emoji}</span>
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Logo text input */}
          <div>
            <label className="text-sm text-[var(--zny-text-secondary)] mb-2 block">Logo Text</label>
            <input
              type="text"
              value={logoText}
              onChange={(e) => setLogoText(e.target.value)}
              maxLength={20}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-[var(--zny-silk)] placeholder-[var(--zny-text-muted)] focus:border-[var(--zny-gold)]/30 focus:outline-none focus:ring-1 focus:ring-[var(--zny-gold)]/20 transition-all"
              placeholder="Enter brand name"
            />
          </div>

          {/* Engraving style */}
          <div>
            <label className="text-sm text-[var(--zny-text-secondary)] mb-2 block">Engraving Style</label>
            <div className="flex flex-col gap-2">
              {(["laser", "foil", "emboss"] as const).map((style) => (
                <button
                  key={style}
                  onClick={() => setEngravingStyle(style)}
                  className={`px-4 py-2.5 rounded-xl text-sm text-left transition-all duration-300 ${
                    style === engravingStyle
                      ? "border-[var(--zny-gold)]/40 bg-[var(--zny-gold)]/10 text-[var(--zny-gold)]"
                      : "border border-white/10 text-[var(--zny-text-muted)] hover:border-[var(--zny-gold)]/20"
                  }`}
                >
                  {style === "laser" && " Laser Etch — Precision burn mark"}
                  {style === "foil" && " Metallic Foil — Gold/silver stamp"}
                  {style === "emboss" && " Emboss — Raised texture finish"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
