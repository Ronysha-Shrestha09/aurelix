import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";

const GOLD = "#D4AF37";

// A hand that pivots at the centre of the dial. Angle 0 points at 12 o'clock.
function Hand({ handRef, length, width, height, color }) {
  return (
    <group ref={handRef}>
      <mesh position={[0, height, -length / 2 + 0.06]}>
        <boxGeometry args={[width, 0.02, length]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.3} />
      </mesh>
    </group>
  );
}

function WatchModel({ spin }) {
  const group = useRef();
  const hour = useRef();
  const minute = useRef();
  const second = useRef();

  // 12 hour markers around the face
  const markers = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return { x: Math.sin(angle) * 0.88, z: -Math.cos(angle) * 0.88, angle };
      }),
    []
  );

  useFrame((_, delta) => {
    // The hands keep real time
    const now = new Date();
    const s = now.getSeconds() + now.getMilliseconds() / 1000;
    const m = now.getMinutes() + s / 60;
    const h = (now.getHours() % 12) + m / 60;
    const TAU = Math.PI * 2;
    // Negative Y rotation = clockwise when seen from above
    second.current.rotation.y = -(s / 60) * TAU;
    minute.current.rotation.y = -(m / 60) * TAU;
    hour.current.rotation.y = -(h / 12) * TAU;

    // On touch screens there are no drag controls, so turn the watch slowly
    if (spin) group.current.rotation.y += delta * 0.15;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.4}>
      <group ref={group}>
        {/* Case */}
        <mesh>
          <cylinderGeometry args={[1.3, 1.3, 0.3, 64]} />
          <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Strap stubs, top and bottom */}
        <mesh position={[0, -0.02, 1.55]}>
          <boxGeometry args={[0.55, 0.14, 0.9]} />
          <meshStandardMaterial color="#1a1512" metalness={0.1} roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.02, -1.55]}>
          <boxGeometry args={[0.55, 0.14, 0.9]} />
          <meshStandardMaterial color="#1a1512" metalness={0.1} roughness={0.85} />
        </mesh>

        {/* Dial */}
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[1.1, 1.1, 0.05, 64]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.4} roughness={0.4} />
        </mesh>

        {/* Bezel ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.24, 0]}>
          <torusGeometry args={[0.95, 0.025, 16, 64]} />
          <meshStandardMaterial color={GOLD} metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Hour markers, each pointing at the centre */}
        {markers.map((m, i) => (
          <mesh key={i} position={[m.x, 0.26, m.z]} rotation={[0, -m.angle, 0]}>
            <boxGeometry args={[i % 3 === 0 ? 0.08 : 0.05, 0.02, 0.14]} />
            <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.3} />
          </mesh>
        ))}

        {/* Live hands */}
        <Hand handRef={hour} length={0.5} width={0.06} height={0.27} color="#f5f5f5" />
        <Hand handRef={minute} length={0.75} width={0.04} height={0.285} color="#f5f5f5" />
        <Hand handRef={second} length={0.82} width={0.015} height={0.3} color={GOLD} />

        {/* Centre cap */}
        <mesh position={[0, 0.31, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.03, 24]} />
          <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Crown */}
        <mesh rotation={[0, 0, Math.PI / 2]} position={[1.35, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.15, 16]} />
          <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  );
}

export default function Watch3D() {
  const wrapper = useRef(null);
  const [visible, setVisible] = useState(false);
  const [isTouch] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches
  );

  // Only render frames while the watch is on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "100px" }
    );
    if (wrapper.current) observer.observe(wrapper.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      className="flex flex-col w-full bg-[#090909] pt-6 pb-8 md:pt-10 md:pb-12"
    >
      {/* Camera sits above the watch, looking down at the dial */}
      <div ref={wrapper} className="h-[32vh] sm:h-[46vh] md:h-[70vh] w-full">
        <Canvas
          camera={{ position: [0, 3.4, 2.6], fov: 40 }}
          dpr={[1, 2]}
          frameloop={visible ? "always" : "never"}
          // Let the page scroll when a finger moves over the canvas
          style={isTouch ? { touchAction: "pan-y" } : undefined}
        >
          <ambientLight intensity={1.1} />
          <directionalLight position={[3, 6, 3]} intensity={1.8} />
          <directionalLight position={[-3, 2, -2]} intensity={0.7} />
          <directionalLight position={[0, -2, 4]} intensity={0.4} />

          <Suspense fallback={null}>
            <WatchModel spin={isTouch} />
          </Suspense>

          {!isTouch && (
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping
              autoRotate
              autoRotateSpeed={0.8}
              minPolarAngle={Math.PI / 6}
              maxPolarAngle={Math.PI / 2.6}
            />
          )}
        </Canvas>
      </div>

      <div className="mt-4 md:mt-6 text-center text-gray-500 text-xs uppercase tracking-[3px]">
        {isTouch ? "Showing the current time" : "Drag to rotate · Showing the current time"}
      </div>
    </section>
  );
}
