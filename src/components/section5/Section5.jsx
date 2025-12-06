import { Suspense } from "react"
import AncientLetter from "../letter/AncientLetter"
import Letterg from "../letterg/Letterg"
import "./Section5.css"
import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
const Section5 = () => {
  return (
    <>
        <div className="sect5_main">
          <AncientLetter />
          
        </div>
    </>
  )
}

export default Section5