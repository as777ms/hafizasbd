import { motion } from "framer-motion";


const FallingLeaves = ({ leafCount = 20, alaf1, alaf2, alaf3, alaf4 }) => {
  const leaves = Array.from({ length: leafCount });
const leafImages = [
  alaf1,
  alaf2,
  alaf3,
  alaf4
];

  return (
    <>
      {leaves.map((_, i) => {
        const size = Math.random() * 40 + 20; // leaf size in px
        const leftStart = Math.random() * 100; // start X%
        const duration = Math.random() * 8 + 5; // 5-13s
        const delay = Math.random() * 5;
        const drift = (Math.random() - 0.5) * 50; // horizontal drift
        const leafSrc = leafImages[Math.floor(Math.random() * leafImages.length)];

        return (
          <motion.img
            key={i}
            src={leafSrc}
            alt="falling leaf"
            style={{
              position: "absolute",
              top: -50,
              left: `${leftStart}%`,
              width: size,
              height: "auto",
              zIndex: 5,
              pointerEvents: "none",
            }}
            animate={{
              y: ["-10px", "100vh"],
              x: [0, drift, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: duration,
              delay: delay,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
            }}
          />
        );
      })}
    </>
  );
};

export default FallingLeaves;
