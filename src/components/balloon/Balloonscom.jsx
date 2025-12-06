import { OrbitControls } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import { Suspense } from "react"
import Balloon from "./Balloon"

const Balloonscom = () => {
    console.log("Ballo")
  return (  
    <>
      <Canvas camera={{ position: [0, 1, 4.10] }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 2, 2]} intensity={1} />

        <Suspense fallback={
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="gray" />
          </mesh>
        }>
          <Balloon scale={3} position={[0, -4, 0]} />
        </Suspense>

        <OrbitControls enablePan enableRotate enableZoom={false} />
      </Canvas>  
    </>
  )
}

export default Balloonscom
