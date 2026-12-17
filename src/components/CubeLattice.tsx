import { useMemo, useRef, useState, type ElementRef, type MutableRefObject } from 'react';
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

type SpinState = { hovering: boolean; dragging: boolean };

const BASE_SPEED = 0.9; // OrbitControls-Einheit, ca. 67 s pro Umdrehung
const RAD_PER_SPEED = (2 * Math.PI) / 60; // rad/s je Speed-Einheit
const MAX_OMEGA = 16; // rad/s, ca. 2,5 Umdrehungen pro Sekunde
const GAIN = 1.6; // wie stark jedes Drehen den Schwung erhoeht
const RELAX = 0.22; // Reibung: je kleiner, desto laenger bleibt er schnell

// Dreh-Schwung: Jedes Drehen addiert Geschwindigkeit, die nach dem Loslassen
// erhalten bleibt und nur langsam durch Reibung auf die ruhige
// Grundgeschwindigkeit zurueckgeht.
function Spin({
  controls,
  state,
  reduceMotion,
}: {
  controls: MutableRefObject<ElementRef<typeof OrbitControls> | null>;
  state: MutableRefObject<SpinState>;
  reduceMotion: boolean;
}) {
  const omega = useRef(0); // Azimut-Geschwindigkeit in rad/s (negativ = Autorotation)
  const lastAz = useRef<number | null>(null);

  useFrame((_, delta) => {
    const c = controls.current;
    if (!c || delta <= 0) return;
    const dt = Math.min(delta, 0.1);

    const az = c.getAzimuthalAngle();
    let d = lastAz.current === null ? 0 : az - lastAz.current;
    lastAz.current = az;
    if (d > Math.PI) d -= 2 * Math.PI;
    if (d < -Math.PI) d += 2 * Math.PI;

    if (state.current.dragging) {
      // Jedes Drehen addiert Schwung: weiter in dieselbe Richtung = immer schneller,
      // gegen die Richtung = bremst ab.
      omega.current += d * GAIN;
      omega.current = Math.max(-MAX_OMEGA, Math.min(MAX_OMEGA, omega.current));
      c.autoRotateSpeed = 0;
      return;
    }

    const base = reduceMotion || state.current.hovering ? 0 : -BASE_SPEED * RAD_PER_SPEED;
    omega.current += (base - omega.current) * (1 - Math.exp(-dt * RELAX));
    c.autoRotateSpeed = -omega.current / RAD_PER_SPEED;
  });

  return null;
}

export default function CubeLattice() {
  // Index 2,2,2 ist der vordere untere Eckwuerfel, wie das blaue Feld im Logo.
  const [filled, setFilled] = useState<Set<string>>(() => new Set(['2,2,2']));
  const controls = useRef<ElementRef<typeof OrbitControls> | null>(null);
  const spin = useRef<SpinState>({ hovering: false, dragging: false });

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
            onHover={(h) => (spin.current.hovering = h)}
          />
        ))}
      </group>
      <OrbitControls
        ref={controls}
        enablePan={false}
        enableZoom={false}
        enableDamping={false}
        autoRotate
        autoRotateSpeed={BASE_SPEED}
        minPolarAngle={0.35}
        maxPolarAngle={Math.PI - 0.35}
        onStart={() => (spin.current.dragging = true)}
        onEnd={() => (spin.current.dragging = false)}
      />
      <Spin controls={controls} state={spin} reduceMotion={reduceMotion} />
    </Canvas>
  );
}
