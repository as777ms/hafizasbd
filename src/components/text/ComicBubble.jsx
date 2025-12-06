// ComicBubble.jsx
import React from "react";
import "./ComicBubble.css";

export default function ComicBubble({ text, type = "speech", color = "#fff", borderColor = "#000" }) {
  return (
    <div className={`comic-bubble ${type}`} style={{ backgroundColor: color, borderColor }}>
      {text}
      <div className={`comic-arrow ${type}`} />
    </div>
  );
}
