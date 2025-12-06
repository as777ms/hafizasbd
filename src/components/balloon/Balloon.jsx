import { useGLTF } from "@react-three/drei";

export default function Balloon(props) {
    const { scene } = useGLTF("/models/balloon.glb");

  return <primitive object={scene} {...props} />;
}
