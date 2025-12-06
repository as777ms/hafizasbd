import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense } from "react";
import Brown_eye from '../brown_eye/Brown_eye';
import './Section2.css';
import ComicBubble from "../text/ComicBubble";
import BubbleHi from "../commic_stuff/BubbleHi";
import { color } from "framer-motion";
import Bubble from "../commic_stuff/Bubble";

const Section2 = ({ wolf2 }) => {
  return (
    <div className="section2_main">
      <div className="sec2_wolf">
        <Canvas camera={{ position: [0, -2, 4.10] }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[2, 2, 2]} intensity={1} />

          {/* Lazy load 3D model with minimal fallback */}
          <Suspense fallback={<mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="gray" />
          </mesh>}>
            <Brown_eye scale={3.90} position={[0, -1, 0]} />
          </Suspense>

          <OrbitControls enablePan enableRotate enableZoom />
        </Canvas>
      </div>
          
      <div className="sec2_text">
        {/* <div style={{ padding: "50px", background: "#e0f7fa" }}> */}
              {/* <ComicBubble text="Your eyes a whole search of safety" /> */}
        <div className="bubble-overlay1q">
            <BubbleHi text="Your eyes such a beaty and your smile your teeth" />
          </div>
        {/* </div> */}
      </div>
      <div className="another">
            <Bubble text="Your eyes tell the truth even when your smile tries to cover it. There’s a quiet ache in them, a tired shine that shows everything you’ve carried. Even in your happiest photos, they stay honest—light fighting its way through. I hope one day that heaviness loosens, and your eyes get to glow without holding pain.I hope one day that look softens, not because you’re hiding better, but because the hurt finally lets go and your eyes get to shine without carrying anything heavy."/>
      
      </div>
    </div>
  );
};

export default Section2;
