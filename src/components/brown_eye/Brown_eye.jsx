import { useGLTF } from "@react-three/drei";

export default function Brown_eye(props) {
  const { scene } = useGLTF("/models/eye.glb");
  return <primitive object={scene} {...props} />;
}
