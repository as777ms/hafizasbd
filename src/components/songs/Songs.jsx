import { motion } from "framer-motion";
import { useRef, useState } from "react";

const Songs = ({ song1, song2, song3, song4, song5, song6, song7, song8, song9, song10, song11, song12, song13, song14, song15 }) => {
  const tracks = [song1, song2, song1, song2, song3, song4, song5, song6, song7, song8, song9, song10, song11, song12, song13, song14, song15];
  const [current, setCurrent] = useState(null);
  const audioRefs = useRef([]);

  const handlePlay = (i) => {
    audioRefs.current.forEach((audio, idx) => {
      if (audio && idx !== i) audio.pause();
    });
    setCurrent(i);
    audioRefs.current[i]?.play();
  };

  return (
   <div
  style={{
    display: "flex",
    flexWrap: "wrap",      // allows songs to move to next line if container is small
    gap: "16px",            // spacing between song cards
    justifyContent: "center", // center the cards horizontally
  }}
>
  {tracks.map((track, i) => (
    <motion.div
      key={i}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.1 }}
      whileHover={{ scale: 1.01 }}
      style={{
        display: "flex",
        flexDirection: "column",  // stack audio + button vertically inside each card
        alignItems: "center",
        gap: "8px",
        padding: "20px",
        width: "400px",          // fixed width for each card
        borderRadius: "12px",
        background: "rgba(255, 255, 255, 0.05)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(10px)",
      }}
    >
      <audio
        ref={(el) => (audioRefs.current[i] = el)}
        src={track}
        preload="auto"
        onPlay={() => handlePlay(i)}
        style={{ width: "100%" }}
        controls
      />
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          const link = document.createElement("a");
          link.href = track;
          link.download = track.split("/").pop();
          link.click();
        }}
        style={{
          padding: "10px 16px",
          borderRadius: "8px",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          background: "rgba(255, 255, 255, 0.1)",
          color: "#ffffff",
          fontWeight: "400",
          cursor: "pointer",
          fontSize: "0.875rem",
          letterSpacing: "0.5px",
          width: "100%",
          textAlign: "center",
        }}
      >
        DOWNLOAD
      </motion.button>
    </motion.div>
  ))}
</div>

  );
};

export default Songs;