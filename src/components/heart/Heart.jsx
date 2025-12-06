import { useGLTF } from "@react-three/drei";

export default function Heart(props) {
  const { scene } = useGLTF("/models/heart1k-v2.glb");
  return <primitive object={scene} {...props} />;
}
