import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const ACCENT = new THREE.Color('#2f5fd0');
const GLASS = new THREE.Color('#faf8f3');
const HOVER = new THREE.Color('#c9d6f5');
const INK = '#1d1c1a';

type CubeProps = {
  position: [number, number, number];
  on: boolean;
  onToggle: () => void;
  onHover: (hovering: boolean) => void;
};

function Cube({ position, on, onToggle, onHover }: CubeProps) {
  const material = useRef<THREE.MeshStandardMaterial>(null);
  const [hover, setHover] = useState(false);

  // Farbe und Deckkraft weich an den Zielwert angleichen.
  useFrame((_, delta) => {
    const m = material.current;
    if (!m) return;
    const target = on ? ACCENT : hover ? HOVER : GLASS;
    const opacity = on ? 0.82 : hover ? 0.7 : 0.38;
    const k = 1 - Math.exp(-delta * 12);
    m.color.lerp(target, k);
    m.opacity += (opacity - m.opacity) * k;
  });

  return (
    <mesh
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        // e.delta = Distanz zwischen Maus-runter und Maus-hoch: bei einem Drag nichts fuellen.
        if (e.delta > 4) return;
        onToggle();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
        onHover(true);
      }}
      onPointerOut={() => {
        setHover(false);
        onHover(false);
      }}
    >
      <boxGeometry args={[0.62, 0.62, 0.62]} />
      <meshStandardMaterial
        ref={material}
        color={GLASS}
        transparent
        opacity={0.38}
        roughness={0.6}
        metalness={0}
        depthWrite={false}
      />
      <Edges color={on ? '#2f5fd0' : INK} threshold={15} />
    </mesh>
  );
}

export default function CubeLattice() {
  // Index 2,2,2 ist der vordere untere Eckwuerfel, wie das blaue Feld im Logo.
  const [filled, setFilled] = useState<Set<string>>(() => new Set(['2,2,2']));
  const [hovering, setHovering] = useState(false);
  const [dragging, setDragging] = useState(false);

  const reduceMotion = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  const cubes = useMemo(() => {
    const list: { id: string; position: [number, number, number] }[] = [];
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++)
        for (let k = 0; k < 3; k++)
          list.push({ id: `${i},${j},${k}`, position: [i - 1, 1 - j, k - 1] });
    return list;
  }, []);

  const toggle = (id: string) =>
    setFilled((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <Canvas
      camera={{ position: [4.4, 3.1, 5.4], fov: 34 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <group>
        {cubes.map((c) => (
          <Cube
            key={c.id}
            position={c.position}
            on={filled.has(c.id)}
            onToggle={() => toggle(c.id)}
            onHover={setHovering}
          />
        ))}
      </group>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableDamping
        autoRotate={!reduceMotion && !hovering && !dragging}
        autoRotateSpeed={0.9}
        minPolarAngle={0.35}
        maxPolarAngle={Math.PI - 0.35}
        onStart={() => setDragging(true)}
        onEnd={() => setDragging(false)}
      />
    </Canvas>
  );
}
