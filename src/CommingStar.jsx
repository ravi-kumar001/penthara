import { useState } from "react";

export default function CommingStar() {
  const [showStar, setShowStar] = useState(false);

  const stars = [
    { top: -40, left: -80, delay: "0s" },
    { top: -20, left: 140, delay: "0.3s" },
    { top: -60, left: -100, delay: "0.6s" },
    { top: -70, left: 20, delay: "0.9s" },
    { top: 120, left: 30, delay: "1.2s" },
  ];

  return (
    <div
      style={{
        width: "300px",
        margin: "50px auto",
        textAlign: "center",
        position: "relative",
        padding: "60px 0",
      }}
      onMouseEnter={() => setShowStar(true)}
      onMouseLeave={() => setShowStar(false)}
    >
      {showStar &&
        stars.map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: `${s.top}px`,
              left: `${s.left}px`,
              fontSize: "20px",
              animation: "blink 1.5s ease-in-out infinite",
              animationDelay: s.delay,
              pointerEvents: "none",
            }}
          >
            🌟
          </div>
        ))}

      <h1
        style={{
          fontSize: "32px",
          fontWeight: "bold",
          color: showStar ? "#ffcc00" : "#fff",
          transition: "0.3s",
        }}
      >
        Coming Soon
      </h1>

      <style>
        {`
          @keyframes blink {
            0% {
              opacity: 0;
              transform: scale(0.8);
            }
            50% {
              opacity: 1;
              transform: scale(1);
            }
            100% {
              opacity: 0;
              transform: scale(0.8);
            }
          }
        `}
      </style>
    </div>
  );
}
