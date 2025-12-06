import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import confetti from "canvas-confetti";
import Cake from "./Cake";
import "./Cakeim.css";

function ConfettiOnce() {
  useEffect(() => {
    const t = setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 90,
        startVelocity: 50,
        origin: { y: 0.6 }
      });

      confetti({
        particleCount: 100,
        spread: 120,
        startVelocity: 60,
        origin: { x: 0.2, y: 0.7 }
      });

      confetti({
        particleCount: 100,
        spread: 120,
        startVelocity: 60,
        origin: { x: 0.8, y: 0.7 }
      });
    }, 200);

    return () => clearTimeout(t);
  }, []);

  return null; // this component only fires confetti
}

const Cakeim = () => {
  return (
    <>
      <Canvas
        style={{ width: "100%", height: "100%" }}
        camera={{ position: [0, 1, 4.1] }}
      >
        {/* Confetti triggers once when the component mounts */}
        <ConfettiOnce />

        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 2, 2]} intensity={1} />

        <Suspense
          fallback={
            <mesh>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="gray" />
            </mesh>
          }
        >
          {/* 🧁 Your Cake — untouched */}
          <Cake scale={24} position={[0, -3, 0]} />
        </Suspense>

        <OrbitControls enablePan={true} enableRotate={true} enableZoom={false} />
      </Canvas>
    </>
  );
};

export default Cakeim;
