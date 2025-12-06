import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense } from "react";
import Heart from "../heart/Heart";
import './Section3.css';
import BubbleHi from "../commic_stuff/BubbleHi";
import Nigora from "../nigora/Nigora";

const Section3 = () => {
  return (
    <div className="block parallax3">
         
    <div className="sec3_main">
      <div className="sec3_text">
        {/* <h1></h1> */}
        <div className="niga_convert">
          <Nigora />
        </div>
          
      </div>
    
      <div className="sec3_canvas_wrapper">
        <Canvas camera={{ position: [0, 0, 8] }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[2, 2, 2]} intensity={1} />

          {/* Lazy load Heart model */}
          <Suspense fallback={<mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="gray" />
          </mesh>}>
          {/* syuka yobanaya znachit position 0 =left -4,5=top itd x,y,z position={[x, y, z]}*/} {/* x → left (-) / right (+) y → down (-) / up (+) z → forward (-) / backward (+) */}
            <Heart scale={[4, 5, 4]} position={[0, -4.5, 0]} />
          </Suspense>

          <OrbitControls enablePan enableRotate enableZoom />
        </Canvas>
      </div>
    </div>
    </div>
  );
};

export default Section3;
