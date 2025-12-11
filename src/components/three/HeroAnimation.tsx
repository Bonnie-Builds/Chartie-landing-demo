import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const BRAND_BLUE = "#007AFF";
const BRAND_CYAN = "#00C6FF";

function NeuralNetwork({ count = 150, radius = 4 }) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const groupRef = useRef<THREE.Group>(null);

  // Generate points and connections
  const { positions, colors, lineIndices } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const lineIndices = [];
    
    const color1 = new THREE.Color(BRAND_BLUE);
    const color2 = new THREE.Color(BRAND_CYAN);
    const tempColor = new THREE.Color();

    for (let i = 0; i < count; i++) {
      // Spherical distribution
      const r = radius * Math.cbrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Mix colors based on position
      tempColor.lerpColors(color1, color2, (y / radius + 1) / 2);
      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;
    }

    // Connect nearby points
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < 1.5) {
          lineIndices.push(i, j);
        }
      }
    }

    return { 
      positions, 
      colors, 
      lineIndices: new Uint16Array(lineIndices) 
    };
  }, [count, radius]);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Slow rotation
    groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.05) * 0.1;

    // Mouse parallax (subtle)
    const { x, y } = state.pointer;
    groupRef.current.rotation.x += -y * 0.1;
    groupRef.current.rotation.y += x * 0.1;
  });

  return (
    <group ref={groupRef}>
      {/* Nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Connections */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute 
            attach="index" 
            args={[lineIndices, 1]} 
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={BRAND_BLUE}
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
      
      {/* Main Neural Core */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <NeuralNetwork count={250} radius={4} />
      </Float>

      {/* Floating Data Particles */}
      <Sparkles 
        count={100} 
        scale={12} 
        size={2} 
        speed={0.4} 
        opacity={0.4} 
        color={BRAND_CYAN}
      />
      
      {/* Background Ambience */}
      <Sparkles 
        count={50} 
        scale={20} 
        size={5} 
        speed={0.2} 
        opacity={0.1} 
        color={BRAND_BLUE}
      />
    </>
  );
}

export default function HeroAnimation() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        dpr={[1, 2]}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
        camera={{ position: [0, 0, 10], fov: 50 }}
      >
        <Scene />
        {/* Fog to fade edges */}
        <fog attach="fog" args={['#050505', 5, 20]} />
      </Canvas>
    </div>
  );
}
