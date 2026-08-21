"use client";

import { motion } from "framer-motion";
import { Heart, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Chapter09() {
  const router = useRouter();

  return (
    <main className="relative min-h-[100svh] w-full overflow-hidden text-[#f9e8ec]">
      <div className="relative z-10 flex min-h-[100svh] w-full items-center justify-center px-5 py-14 sm:px-6">
        <div className="flex w-full max-w-3xl flex-col items-center text-center">

          {/* Chapter */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-[10px] uppercase tracking-[0.45em] text-[#d995a8]/80 sm:text-xs"
          >
            Chapter Nine
          </motion.p>

          {/* Title */}

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.3,
              delay: 0.5,
            }}
            className="mt-5 font-[family-name:'Cormorant_Garamond'] text-6xl font-medium text-[#fff4f1] sm:text-8xl"
          >
            237 KM
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              duration: 1,
              delay: 1.3,
            }}
            className="my-7 h-px w-16 bg-[#d97891]/60"
          />

          {/* Intro */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 1.7,
            }}
            className="max-w-md"
          >
            <p className="text-sm leading-8 text-[#cda9b3] sm:text-base">
              Somewhere between your home and mine,
              <br />
              there are 237 kilometres.
            </p>

            <p className="mt-6 font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f4dce2] sm:text-3xl">
              Roads.
              <br />
              Cities.
              <br />
              Traffic.
              <br />
              Time.
            </p>
          </motion.div>

          {/* =====================================================
              DISTANCE MAP
          ===================================================== */}

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.5,
              delay: 3.1,
            }}
            className="relative mt-10 h-[390px] w-full max-w-xl sm:h-[420px]"
          >
            {/* Ambient glow */}

            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8f3655]/10 blur-3xl" />

            {/* Decorative map dots */}

            <MapDots />

            {/* Route */}

            <svg
              viewBox="0 0 300 360"
              className="absolute left-1/2 top-1/2 h-[360px] w-[300px] -translate-x-1/2 -translate-y-1/2"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Main route */}

              <motion.path
                d="M150 45 C85 95 215 125 150 180 C85 235 215 260 150 315"
                fill="none"
                stroke="#d97891"
                strokeOpacity="0.25"
                strokeWidth="2"
                strokeDasharray="5 8"
                initial={{
                  pathLength: 0,
                }}
                animate={{
                  pathLength: 1,
                }}
                transition={{
                  duration: 2.5,
                  delay: 3.8,
                  ease: "easeInOut",
                }}
              />

              {/* Small route dots */}

              {[85, 145, 215, 275].map((y, index) => (
                <circle
                  key={index}
                  cx={index % 2 === 0 ? 118 : 182}
                  cy={y}
                  r="2"
                  fill="#d97891"
                  fillOpacity="0.35"
                />
              ))}
            </svg>

            {/* YOU */}

            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 4.2,
              }}
              className="absolute left-1/2 top-2 -translate-x-1/2"
            >
              <LocationAvatar
                variant="boy"
                label="Me"
              />
            </motion.div>

            {/* HEART TRAVELLING */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.4,
              }}
              animate={{
                opacity: [0, 1, 1, 1, 0],
                scale: [0.4, 1, 1.1, 1, 0.7],
                top: ["13%", "29%", "47%", "67%", "84%"],
              }}
              transition={{
                duration: 5,
                delay: 5,
                repeat: Infinity,
                repeatDelay: 1.5,
                ease: "easeInOut",
              }}
              className="absolute left-1/2 z-20 -translate-x-1/2"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-[#d97891]/30 blur-xl" />

                <Heart
                  size={23}
                  strokeWidth={1}
                  className="relative fill-[#d97891]/20 text-[#e889a0]"
                />
              </div>
            </motion.div>

            {/* HER */}

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 4.7,
              }}
              className="absolute bottom-1 left-1/2 -translate-x-1/2"
            >
              <LocationAvatar
                variant="girl"
                label="You"
              />
            </motion.div>
          </motion.div>

          {/* Distance explanation */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 5.5,
            }}
            className="max-w-md"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f4dce2] sm:text-3xl">
              All that distance between two people
              <br className="hidden sm:block" />
              who once spent three years
              <br className="hidden sm:block" />
              just a few steps away.
            </p>
          </motion.div>

          {/* Sometimes */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.2,
              delay: 7,
            }}
            className="mt-9 max-w-md"
          >
            <p className="text-sm leading-8 text-[#cda9b3] sm:text-base">
              Sometimes 237 KM feels like a lot.
            </p>

            <p className="mt-5 font-[family-name:'Cormorant_Garamond'] text-2xl italic text-[#fff4f1] sm:text-3xl">
              Sometimes it feels like nothing.
            </p>
          </motion.div>

          {/* Final reveal */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1.4,
              delay: 8.4,
            }}
            className="mt-10"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-3xl italic leading-relaxed text-[#f0a6b8] sm:text-4xl">
              Because no matter how far you are...
            </p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 1.2,
                delay: 9.5,
              }}
              className="mt-5 font-[family-name:'Cormorant_Garamond'] text-4xl font-semibold text-[#fff4f1] sm:text-5xl"
            >
              you're still here.
            </motion.p>
          </motion.div>

          {/* Heart locations */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.2,
              delay: 10.3,
            }}
            className="mt-7 flex items-center gap-3 text-[#cda9b3]"
          >
            <span className="text-xs tracking-wide">
              In my thoughts.
            </span>

            <Heart
              size={13}
              className="fill-[#d97891]/20 text-[#d97891]"
            />

            <span className="text-xs tracking-wide">
              In my memories.
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.2,
              delay: 10.8,
            }}
            className="mt-2 font-[family-name:'Cormorant_Garamond'] text-xl italic text-[#d995a8]"
          >
            In my heart.
          </motion.p>

          {/* Continue */}

          <motion.button
            type="button"
            onClick={() => router.push("/chapters/chapter-10")}
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 12,
            }}
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="group mt-10 flex cursor-pointer items-center gap-3 rounded-full border border-[#d97891]/30 bg-[#4a1228]/20 px-7 py-3 text-sm font-light tracking-wide text-[#fff4f1] backdrop-blur-md transition-all duration-500 hover:border-[#d97891]/60 hover:bg-[#4a1228]/40"
          >
            <span>Continue</span>

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </motion.button>
        </div>
      </div>
    </main>
  );
}

/* =========================================================
   MAP DOTS
========================================================= */

function MapDots() {
  const dots = [
    [18, 18],
    [30, 34],
    [72, 22],
    [82, 44],
    [15, 57],
    [88, 66],
    [22, 78],
    [75, 88],
    [40, 12],
    [61, 92],
  ];

  return (
    <div className="absolute inset-0">
      {dots.map(([left, top], index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.15, 0.4, 0.15],
          }}
          transition={{
            duration: 3 + index * 0.2,
            repeat: Infinity,
            delay: 3 + index * 0.15,
          }}
          className="absolute h-1 w-1 rounded-full bg-[#d97891]"
          style={{
            left: `${left}%`,
            top: `${top}%`,
          }}
        />
      ))}
    </div>
  );
}

/* =========================================================
   LOCATION AVATAR
========================================================= */

function LocationAvatar({
  variant,
  label,
}: {
  variant: "boy" | "girl";
  label: string;
}) {
  const isBoy = variant === "boy";

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="absolute -inset-3 rounded-full bg-[#d97891]/5 blur-xl" />

        <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#d97891]/25 bg-[#351925]/70 backdrop-blur-sm sm:h-20 sm:w-20">
          <MiniAvatar variant={variant} />
        </div>

        <div className="absolute -bottom-1 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border border-[#d97891]/30 bg-[#321723]">
          <MapPin
            size={10}
            strokeWidth={1.5}
            className="text-[#d97891]"
          />
        </div>
      </div>

      <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-[#cda9b3]">
        {label}
      </p>
    </div>
  );
}

/* =========================================================
   MINI AVATAR
========================================================= */

function MiniAvatar({
  variant,
}: {
  variant: "boy" | "girl";
}) {
  const isBoy = variant === "boy";

  return (
    <svg
      viewBox="0 0 100 145"
      className="h-14 w-12 sm:h-16 sm:w-14"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Head */}

      <ellipse
        cx="50"
        cy="38"
        rx="19"
        ry="22"
        fill="#dba58f"
      />

      {/* Hair */}

      {isBoy ? (
        <path
          d="M32 39 C31 18 42 10 55 12 C69 14 75 25 70 42 C64 34 56 31 48 33 C42 34 37 36 32 39Z"
          fill="#24151c"
        />
      ) : (
        <path
          d="M28 45 C25 20 39 9 53 10 C70 11 78 25 73 48 C68 35 61 30 51 29 C42 29 35 35 28 45Z"
          fill="#321923"
        />
      )}

      {/* Eyes */}

      <circle cx="43" cy="40" r="1.7" fill="#351b27" />
      <circle cx="57" cy="40" r="1.7" fill="#351b27" />

      {/* Smile */}

      <path
        d="M45 49 Q50 52 55 49"
        fill="none"
        stroke="#7d4652"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Body */}

      <path
        d="M32 65 Q50 58 68 65 L76 112 L24 112 Z"
        fill={isBoy ? "#292d3a" : "#6b3047"}
      />

      {/* Arms */}

      <path
        d="M32 70 Q25 83 23 103"
        fill="none"
        stroke="#dba58f"
        strokeWidth="7"
        strokeLinecap="round"
      />

      <path
        d="M68 70 Q75 83 77 103"
        fill="none"
        stroke="#dba58f"
        strokeWidth="7"
        strokeLinecap="round"
      />

      {/* Legs */}

      <path
        d="M42 112 L41 137"
        stroke="#292f3b"
        strokeWidth="10"
        strokeLinecap="round"
      />

      <path
        d="M58 112 L59 137"
        stroke="#292f3b"
        strokeWidth="10"
        strokeLinecap="round"
      />
    </svg>
  );
}