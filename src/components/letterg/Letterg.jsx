import { useGLTF } from "@react-three/drei"

export default function Letterg(props) {
  const { scene } = useGLTF("./models/letter_alt.glb")
  return <primitive object={scene} {...props} />
}
