import { useGLTF } from "@react-three/drei";

export default function Cake(props) {
  const { scene } = useGLTF("/models/cake.glb");
  return <primitive object={scene} {...props} />;
}
