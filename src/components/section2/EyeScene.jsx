import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import Brown_eye from "../brown_eye/Brown_eye";

export default function EyeScene() {
  const scroll = useScroll();

  useFrame((state) => {
    const t = scroll.offset; // 0 → 1 based on scroll inside ScrollControls

    // CAMERA ZOOM-IN EFFECT
    state.camera.position.z = 10 - t * 7; 
    state.camera.updateProjectionMatrix();

    // DARKEN SCENE BY LOWERING LIGHT AS WE SCROLL
    state.scene.background = `rgba(0,0,0,${t})`;
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 2, 2]} intensity={1} />

      {/* Eye Model */}
      <Brown_eye scale={4} position={[0, -1, 0]} />
    </>
  );
}
