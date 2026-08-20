"use client";

import { motion } from "framer-motion";

/* =========================================================
   SMALL FLOATING LIGHTS
========================================================= */

const particles = [
  { left: "7%", top: "18%", size: 2, delay: 0 },
  { left: "16%", top: "67%", size: 1, delay: 2 },
  { left: "27%", top: "31%", size: 2, delay: 4 },
  { left: "39%", top: "79%", size: 1, delay: 1 },
  { left: "51%", top: "13%", size: 1, delay: 3 },
  { left: "63%", top: "72%", size: 2, delay: 5 },
  { left: "75%", top: "27%", size: 1, delay: 2 },
  { left: "88%", top: "63%", size: 2, delay: 4 },
  { left: "94%", top: "18%", size: 1, delay: 6 },
];

/* =========================================================
   FAR PETALS
========================================================= */

const farPetals = [
  { left: "2%", delay: 1, duration: 25, size: 8, drift: 35 },
  { left: "9%", delay: 8, duration: 29, size: 7, drift: -30 },
  { left: "16%", delay: 4, duration: 27, size: 9, drift: 40 },
  { left: "24%", delay: 12, duration: 31, size: 7, drift: -35 },
  { left: "32%", delay: 6, duration: 28, size: 8, drift: 30 },
  { left: "40%", delay: 10, duration: 30, size: 7, drift: -40 },
  { left: "48%", delay: 3, duration: 26, size: 8, drift: 35 },
  { left: "56%", delay: 9, duration: 28, size: 7, drift: -30 },
  { left: "64%", delay: 5, duration: 31, size: 9, drift: 40 },
  { left: "72%", delay: 13, duration: 27, size: 7, drift: -35 },
  { left: "80%", delay: 7, duration: 29, size: 8, drift: 35 },
  { left: "88%", delay: 2, duration: 26, size: 7, drift: -40 },
  { left: "96%", delay: 11, duration: 30, size: 8, drift: 30 },
];

/* =========================================================
   MIDDLE PETALS
========================================================= */

const middlePetals = [
  { left: "4%", delay: 0, duration: 19, size: 15, drift: 70 },
  { left: "11%", delay: 7, duration: 22, size: 11, drift: -55 },
  { left: "18%", delay: 3, duration: 24, size: 14, drift: 65 },
  { left: "27%", delay: 10, duration: 21, size: 17, drift: -80 },
  { left: "35%", delay: 2, duration: 20, size: 13, drift: 75 },
  { left: "43%", delay: 8, duration: 25, size: 10, drift: -65 },
  { left: "50%", delay: 12, duration: 23, size: 16, drift: 70 },
  { left: "58%", delay: 4, duration: 21, size: 12, drift: -75 },
  { left: "65%", delay: 9, duration: 20, size: 16, drift: 60 },
  { left: "73%", delay: 1, duration: 24, size: 11, drift: -70 },
  { left: "80%", delay: 6, duration: 22, size: 15, drift: 80 },
  { left: "87%", delay: 11, duration: 20, size: 13, drift: -65 },
  { left: "94%", delay: 5, duration: 23, size: 16, drift: 75 },
];

/* =========================================================
   NEAR PETALS
========================================================= */

const nearPetals = [
  { left: "12%", delay: 5, duration: 27, size: 25, drift: 100 },
  { left: "42%", delay: 14, duration: 30, size: 22, drift: -90 },
  { left: "73%", delay: 2, duration: 28, size: 27, drift: 110 },
];

const roses = [
  {
    left: "3%",
    top: "8%",
    size: 72,
    delay: 0,
    duration: 8,
    opacity: 0.42,
  },
  {
    left: "88%",
    top: "13%",
    size: 58,
    delay: 2,
    duration: 10,
    opacity: 0.34,
  },
  {
    left: "7%",
    top: "76%",
    size: 62,
    delay: 4,
    duration: 9,
    opacity: 0.32,
  },
  {
    left: "89%",
    top: "78%",
    size: 76,
    delay: 1,
    duration: 11,
    opacity: 0.38,
  },
  {
    left: "24%",
    top: "5%",
    size: 32,
    delay: 3,
    duration: 7,
    opacity: 0.2,
  },
  {
    left: "74%",
    top: "87%",
    size: 38,
    delay: 5,
    duration: 8,
    opacity: 0.22,
  },
];
/* =========================================================
   ROSE PETAL
========================================================= */
function RoseBloom({
  left,
  top,
  size,
  delay,
  duration,
  opacity,
  id,
}: {
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
  id: string;
}) {
  return (
    <motion.div
      className="absolute"
      style={{
        left,
        top,
        width: size,
        height: size,
        opacity,
      }}
      animate={{
        scale: [1, 1.05, 1],
        rotate: [-3, 3, -3],
        opacity: [opacity * 0.7, opacity, opacity * 0.7],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg
        viewBox="0 0 100 100"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`rose-${id}`}>
            <stop offset="0%" stopColor="#f7c0cc" />
            <stop offset="35%" stopColor="#e78ca3" />
            <stop offset="70%" stopColor="#b94465" />
            <stop offset="100%" stopColor="#67162f" />
          </radialGradient>

          <filter id={`glow-${id}`}>
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>

        {/* Soft glow behind rose */}
        <circle
          cx="50"
          cy="50"
          r="30"
          fill="#d97891"
          opacity="0.16"
          filter={`url(#glow-${id})`}
        />

        {/* Outer petals */}
        <g fill={`url(#rose-${id})`}>
          <ellipse
            cx="50"
            cy="28"
            rx="17"
            ry="27"
            transform="rotate(-8 50 28)"
          />

          <ellipse
            cx="70"
            cy="39"
            rx="17"
            ry="26"
            transform="rotate(48 70 39)"
          />

          <ellipse
            cx="68"
            cy="65"
            rx="17"
            ry="25"
            transform="rotate(105 68 65)"
          />

          <ellipse
            cx="43"
            cy="73"
            rx="17"
            ry="26"
            transform="rotate(160 43 73)"
          />

          <ellipse
            cx="28"
            cy="53"
            rx="17"
            ry="26"
            transform="rotate(215 28 53)"
          />

          <ellipse
            cx="32"
            cy="34"
            rx="16"
            ry="24"
            transform="rotate(285 32 34)"
          />
        </g>

        {/* Inner petals */}
        <g
          fill="none"
          stroke="#f7c0cc"
          strokeOpacity="0.4"
          strokeWidth="2"
        >
          <path d="M50 27 C67 32 70 48 58 58" />
          <path d="M58 58 C51 70 37 64 36 52" />
          <path d="M36 52 C35 39 45 32 50 27" />
        </g>

        {/* Center */}
        <circle
          cx="50"
          cy="48"
          r="10"
          fill="#8f2947"
          opacity="0.85"
        />

        <circle
          cx="50"
          cy="47"
          r="5"
          fill="#f7c0cc"
          opacity="0.65"
        />
      </svg>
    </motion.div>
  );
}
function RosePetal({
  left,
  delay,
  duration,
  size,
  drift,
  depth,
  id,
}: {
  left: string;
  delay: number;
  duration: number;
  size: number;
  drift: number;
  depth: "far" | "middle" | "near";
  id: string;
}) {
  const isFar = depth === "far";
  const isNear = depth === "near";

  const opacity = isFar ? 0.22 : isNear ? 0.42 : 0.62;

  const blurClass = isFar
    ? "blur-[1px]"
    : isNear
      ? "blur-[0.6px]"
      : "";

  return (
    <motion.div
      className={`absolute top-[-60px] ${blurClass}`}
      style={{
        left,
        width: size,
        height: size * 1.45,
        filter: isNear
          ? "drop-shadow(0 0 8px rgba(217,120,145,0.16))"
          : "drop-shadow(0 0 5px rgba(217,120,145,0.1))",
      }}
      initial={{
        y: "-12vh",
        x: 0,
        rotate: -20,
        opacity: 0,
      }}
      animate={{
        y: "118vh",
        x: [0, drift, drift * -0.65, drift * 0.75, drift],
        rotate: [-20, 80, 190, 300, 420],
        opacity: [0, opacity, opacity, opacity * 0.8, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
        times: [0, 0.15, 0.45, 0.75, 1],
      }}
    >
      <svg
        viewBox="0 0 40 58"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id={`petal-gradient-${id}`}
            x1="5"
            y1="5"
            x2="35"
            y2="55"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#f7c0cc" />
            <stop offset="35%" stopColor="#e78ca3" />
            <stop offset="75%" stopColor="#c65373" />
            <stop offset="100%" stopColor="#7d1f3d" />
          </linearGradient>
        </defs>

        {/* Main petal */}
        <path
          d="M20 2 C28 8 36 16 34 27 C32 40 24 51 20 56 C15 51 7 41 5 29 C3 17 11 7 20 2 Z"
          fill={`url(#petal-gradient-${id})`}
          opacity="0.85"
        />

        {/* Petal fold */}
        <path
          d="M20 7 C21 17 23 28 20 47"
          fill="none"
          stroke="#fff4f1"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Inner shadow */}
        <path
          d="M20 8 C13 18 12 31 19 47"
          fill="none"
          stroke="#7d1f3d"
          strokeOpacity="0.2"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

/* =========================================================
   MAIN ATMOSPHERE
========================================================= */

export default function RoseAtmosphere() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* =====================================================
          BASE
      ===================================================== */}

      <div className="absolute inset-0 bg-[#12070d]" />

      {/* =====================================================
          CENTRAL ROSE AURA
      ===================================================== */}

      <motion.div
        className="absolute left-1/2 top-1/2 h-[70vw] w-[70vw] max-h-[750px] max-w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8f2947]/20 blur-[140px]"
        animate={{
          scale: [0.95, 1.08, 0.95],
          opacity: [0.35, 0.62, 0.35],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          LEFT ROSE CLOUD
      ===================================================== */}

      <motion.div
        className="absolute -left-[18%] top-[8%] h-[58vw] w-[58vw] max-h-[650px] max-w-[650px] rounded-full bg-[#a52c50]/20 blur-[125px]"
        animate={{
          x: [0, 90, 25, 0],
          y: [0, 45, -25, 0],
          scale: [1, 1.1, 0.96, 1],
          opacity: [0.35, 0.55, 0.4, 0.35],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          RIGHT PINK CLOUD
      ===================================================== */}

      <motion.div
        className="absolute -right-[18%] bottom-[2%] h-[55vw] w-[55vw] max-h-[620px] max-w-[620px] rounded-full bg-[#d97891]/15 blur-[140px]"
        animate={{
          x: [0, -90, -25, 0],
          y: [0, -45, 30, 0],
          scale: [1, 0.94, 1.08, 1],
          opacity: [0.3, 0.55, 0.38, 0.3],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          TOP SOFT LIGHT
      ===================================================== */}

      <motion.div
        className="absolute left-[35%] top-[-20%] h-[45vw] w-[45vw] max-h-[500px] max-w-[500px] rounded-full bg-[#f0a6b8]/10 blur-[130px]"
        animate={{
          y: [0, 80, 0],
          opacity: [0.2, 0.45, 0.2],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          FAR PETALS
      ===================================================== */}

      <div className="absolute inset-0">
        {farPetals.map((petal, index) => (
          <RosePetal
            key={`far-${index}`}
            {...petal}
            depth="far"
            id={`far-${index}`}
          />
        ))}
      </div>

      {/* =====================================================
          TWO DISTANT LIGHTS
      ===================================================== */}

      <motion.div
        className="absolute left-[20%] top-[43%] h-2 w-2 rounded-full bg-[#f0a6b8] shadow-[0_0_28px_8px_rgba(240,166,184,0.32)]"
        animate={{
          x: [0, 70, 145, 70, 0],
          y: [0, -30, 12, 38, 0],
          opacity: [0.25, 0.7, 0.9, 0.55, 0.25],
          scale: [0.8, 1, 1.15, 1, 0.8],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute right-[20%] top-[51%] h-2 w-2 rounded-full bg-[#f0a6b8] shadow-[0_0_28px_8px_rgba(240,166,184,0.32)]"
        animate={{
          x: [0, -70, -145, -70, 0],
          y: [0, 30, -12, -38, 0],
          opacity: [0.25, 0.65, 0.9, 0.5, 0.25],
          scale: [0.8, 1, 1.15, 1, 0.8],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
{/* =====================================================
    FLOATING ROSE BLOOMS
===================================================== */}

<div className="absolute inset-0">
  {roses.map((rose, index) => (
    <RoseBloom
      key={`rose-${index}`}
      {...rose}
      id={`rose-${index}`}
    />
  ))}
</div>
      {/* =====================================================
          MIDDLE PETALS
      ===================================================== */}

      <div className="absolute inset-0">
        {middlePetals.map((petal, index) => (
          <RosePetal
            key={`middle-${index}`}
            {...petal}
            depth="middle"
            id={`middle-${index}`}
          />
        ))}
      </div>

      {/* =====================================================
          SMALL FLOATING PARTICLES
      ===================================================== */}

      {particles.map((particle, index) => (
        <motion.span
          key={`particle-${index}`}
          className="absolute rounded-full bg-[#f0a6b8]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            boxShadow: "0 0 10px rgba(240,166,184,0.35)",
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.1, 0.55, 0.1],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 5 + (index % 3),
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* =====================================================
          NEAR PETALS
      ===================================================== */}

      <div className="absolute inset-0">
        {nearPetals.map((petal, index) => (
          <RosePetal
            key={`near-${index}`}
            {...petal}
            depth="near"
            id={`near-${index}`}
          />
        ))}
      </div>

      {/* =====================================================
          CENTER HEARTBEAT
      ===================================================== */}

      <motion.div
        className="absolute left-1/2 top-1/2 h-[32vw] w-[32vw] max-h-[420px] max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d97891]/10 blur-[105px]"
        animate={{
          scale: [0.9, 1.08, 0.9],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          VIGNETTE
      ===================================================== */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_12%,rgba(10,3,7,0.68)_100%)]" />

      {/* =====================================================
          FILM GRAIN
      ===================================================== */}

      <div className="absolute inset-0 opacity-[0.028] [background-image:url('data:image/svg+xml,%3Csvg_viewBox=%220_0_180_180%22_xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter_id=%22noise%22%3E%3CfeTurbulence_type=%22fractalNoise%22_baseFrequency=%22.9%22_numOctaves=%224%22_stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect_width=%22100%25%22_height=%22100%25%22_filter=%22url(%23noise)%22_opacity=%22.5%22/%3E%3C/svg%3E')]" />
    </div>
  );
}