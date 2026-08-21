"use client";

import { motion, useReducedMotion } from "framer-motion";

/* =========================================================
   FLOATING LIGHTS
========================================================= */

const particles = [
  { left: "8%", top: "18%", size: 2, delay: 0 },
  { left: "27%", top: "31%", size: 2, delay: 2 },
  { left: "51%", top: "13%", size: 1, delay: 3 },
  { left: "75%", top: "27%", size: 1, delay: 1 },
  { left: "94%", top: "18%", size: 1, delay: 4 },
];

/* =========================================================
   PETALS
   Reduced from the original 29 petals to 16.
========================================================= */

const farPetals = [
  { left: "4%", delay: 1, duration: 28, size: 7, drift: 30 },
  { left: "16%", delay: 7, duration: 31, size: 7, drift: -25 },
  { left: "30%", delay: 4, duration: 29, size: 8, drift: 30 },
  { left: "45%", delay: 10, duration: 32, size: 7, drift: -30 },
  { left: "60%", delay: 5, duration: 30, size: 8, drift: 28 },
  { left: "75%", delay: 12, duration: 29, size: 7, drift: -28 },
  { left: "90%", delay: 2, duration: 31, size: 7, drift: 25 },
];

const middlePetals = [
  { left: "8%", delay: 0, duration: 21, size: 12, drift: 55 },
  { left: "22%", delay: 6, duration: 24, size: 13, drift: -50 },
  { left: "37%", delay: 3, duration: 22, size: 11, drift: 60 },
  { left: "52%", delay: 9, duration: 25, size: 13, drift: -55 },
  { left: "67%", delay: 4, duration: 22, size: 12, drift: 50 },
  { left: "82%", delay: 8, duration: 24, size: 11, drift: -55 },
];

const nearPetals = [
  { left: "18%", delay: 5, duration: 29, size: 20, drift: 75 },
  { left: "72%", delay: 2, duration: 31, size: 22, drift: -80 },
];

/* =========================================================
   ROSES
========================================================= */

const roses = [
  {
    left: "3%",
    top: "8%",
    size: 64,
    delay: 0,
    duration: 9,
    opacity: 0.38,
  },
  {
    left: "88%",
    top: "13%",
    size: 52,
    delay: 2,
    duration: 11,
    opacity: 0.3,
  },
  {
    left: "7%",
    top: "76%",
    size: 56,
    delay: 4,
    duration: 10,
    opacity: 0.28,
  },
  {
    left: "89%",
    top: "78%",
    size: 66,
    delay: 1,
    duration: 12,
    opacity: 0.34,
  },
];

/* =========================================================
   ROSE BLOOM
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
      className="absolute will-change-transform"
      style={{
        left,
        top,
        width: size,
        height: size,
        opacity,
      }}
      animate={{
        scale: [1, 1.035, 1],
        rotate: [-2, 2, -2],
        opacity: [opacity * 0.75, opacity, opacity * 0.75],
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
        </defs>

        {/* Soft glow - no SVG Gaussian blur */}
        <circle
          cx="50"
          cy="50"
          r="30"
          fill="#d97891"
          opacity="0.1"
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
          strokeOpacity="0.35"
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
          opacity="0.8"
        />

        <circle
          cx="50"
          cy="47"
          r="5"
          fill="#f7c0cc"
          opacity="0.6"
        />
      </svg>
    </motion.div>
  );
}

/* =========================================================
   ROSE PETAL
   Uses Framer Motion only for transform/opacity.
========================================================= */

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

  const opacity = isFar ? 0.18 : isNear ? 0.36 : 0.52;

  return (
    <motion.div
      className="absolute top-[-60px] will-change-transform"
      style={{
        left,
        width: size,
        height: size * 1.45,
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

        <path
          d="M20 2 C28 8 36 16 34 27 C32 40 24 51 20 56 C15 51 7 41 5 29 C3 17 11 7 20 2 Z"
          fill={`url(#petal-gradient-${id})`}
          opacity="0.82"
        />

        <path
          d="M20 7 C21 17 23 28 20 47"
          fill="none"
          stroke="#fff4f1"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeLinecap="round"
        />

        <path
          d="M20 8 C13 18 12 31 19 47"
          fill="none"
          stroke="#7d1f3d"
          strokeOpacity="0.18"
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
  const shouldReduceMotion = useReducedMotion();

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
          CENTRAL AURA

          Reduced blur from 140px → 90px
      ===================================================== */}

      <motion.div
        className="absolute left-1/2 top-1/2 h-[75vw] w-[75vw] max-h-[700px] max-w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8f2947]/20 blur-[90px] will-change-transform"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [0.97, 1.05, 0.97],
                opacity: [0.32, 0.5, 0.32],
              }
        }
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          LEFT ROSE CLOUD
      ===================================================== */}

      <motion.div
        className="absolute -left-[20%] top-[8%] h-[55vw] w-[55vw] max-h-[600px] max-w-[600px] rounded-full bg-[#a52c50]/15 blur-[85px] will-change-transform"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 50, 15, 0],
                y: [0, 25, -15, 0],
                scale: [1, 1.05, 0.98, 1],
                opacity: [0.3, 0.42, 0.34, 0.3],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          RIGHT PINK CLOUD
      ===================================================== */}

      <motion.div
        className="absolute -right-[20%] bottom-[2%] h-[52vw] w-[52vw] max-h-[580px] max-w-[580px] rounded-full bg-[#d97891]/10 blur-[90px] will-change-transform"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -50, -15, 0],
                y: [0, -25, 18, 0],
                scale: [1, 0.98, 1.05, 1],
                opacity: [0.25, 0.4, 0.3, 0.25],
              }
        }
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          TOP LIGHT
      ===================================================== */}

      <motion.div
        className="absolute left-[35%] top-[-20%] h-[42vw] w-[42vw] max-h-[450px] max-w-[450px] rounded-full bg-[#f0a6b8]/8 blur-[85px]"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, 50, 0],
                opacity: [0.18, 0.32, 0.18],
              }
        }
        transition={{
          duration: 18,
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
          FLOATING LIGHTS
      ===================================================== */}

      {!shouldReduceMotion && (
        <>
          <motion.div
            className="absolute left-[20%] top-[43%] h-1.5 w-1.5 rounded-full bg-[#f0a6b8] shadow-[0_0_14px_4px_rgba(240,166,184,0.25)] will-change-transform"
            animate={{
              x: [0, 50, 100, 50, 0],
              y: [0, -20, 8, 25, 0],
              opacity: [0.2, 0.55, 0.7, 0.4, 0.2],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="absolute right-[20%] top-[51%] h-1.5 w-1.5 rounded-full bg-[#f0a6b8] shadow-[0_0_14px_4px_rgba(240,166,184,0.25)] will-change-transform"
            animate={{
              x: [0, -50, -100, -50, 0],
              y: [0, 20, -8, -25, 0],
              opacity: [0.2, 0.5, 0.7, 0.4, 0.2],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </>
      )}

      {/* =====================================================
          ROSES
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

      {!shouldReduceMotion &&
        particles.map((particle, index) => (
          <motion.span
            key={`particle-${index}`}
            className="absolute rounded-full bg-[#f0a6b8] will-change-transform"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              boxShadow: "0 0 6px rgba(240,166,184,0.25)",
            }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.08, 0.4, 0.08],
            }}
            transition={{
              duration: 6 + (index % 3),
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
        className="absolute left-1/2 top-1/2 h-[30vw] w-[30vw] max-h-[400px] max-w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d97891]/8 blur-[70px] will-change-transform"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [0.94, 1.05, 0.94],
                opacity: [0.18, 0.35, 0.18],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          VIGNETTE
      ===================================================== */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,rgba(10,3,7,0.68)_100%)]" />

      {/* =====================================================
          FILM GRAIN
          Kept extremely subtle.
      ===================================================== */}

      <div
        className="absolute inset-0 opacity-[0.018] bg-[url('data:image/svg+xml,%3Csvg_viewBox=%220_0_180_180%22_xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter_id=%22noise%22%3E%3CfeTurbulence_type=%22fractalNoise%22_baseFrequency=%22.9%22_numOctaves=%222%22_stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect_width=%22100%25%22_height=%22100%25%22_filter=%22url(%23noise)%22_opacity=%22.4%22/%3E%3C/svg%3E')]"
      />
    </div>
  );
}