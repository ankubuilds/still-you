"use client";

import { motion } from "framer-motion";
import { Heart, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Chapter08() {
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
            Chapter Eight
          </motion.p>

          {/* Date */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 0.5,
            }}
            className="mt-6 font-[family-name:'Cormorant_Garamond'] text-4xl text-[#d97891] sm:text-5xl"
          >
            21 June 2024
          </motion.p>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              duration: 1,
              delay: 1.3,
            }}
            className="my-7 h-px w-16 bg-[#d97891]/60"
          />

          {/* Main title */}

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.4,
              delay: 1.7,
            }}
            className="font-[family-name:'Cormorant_Garamond'] text-5xl font-medium text-[#fff4f1] sm:text-7xl"
          >
            The Last Time We Met
          </motion.h1>

          {/* Story */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.3,
              delay: 2.8,
            }}
            className="mt-9 max-w-md"
          >
            <p className="text-sm leading-8 text-[#cda9b3] sm:text-base">
              I didn't know it would be the last time.
            </p>

            <p className="mt-6 font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f7e2e7] sm:text-3xl">
              We talked.
              <br />
              We laughed.
              <br />
              We spent another ordinary day together.
            </p>
          </motion.div>

          {/* Goodbye scene */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.4,
              delay: 4,
            }}
            className="relative mt-9 h-60 w-full max-w-xl sm:h-72"
          >
            {/* Ambient glow */}

            <div className="absolute left-1/2 top-1/2 h-48 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#743049]/10 blur-3xl" />

            {/* Ground */}

            <div className="absolute bottom-7 left-1/2 h-px w-[80%] -translate-x-1/2 bg-[#d97891]/15" />

            {/* Simple city silhouettes */}

            <CityBackground />

            {/* You */}

            <motion.div
              initial={{ x: 0 }}
              animate={{ x: -12 }}
              transition={{
                duration: 2.5,
                delay: 5,
                ease: "easeInOut",
              }}
              className="absolute bottom-5 left-[31%] sm:left-[35%]"
            >
              <MiniAvatar variant="boy" />
            </motion.div>

            {/* Her */}

            <motion.div
              initial={{ x: 0 }}
              animate={{ x: 12 }}
              transition={{
                duration: 2.5,
                delay: 5,
                ease: "easeInOut",
              }}
              className="absolute bottom-5 right-[31%] sm:right-[35%]"
            >
              <MiniAvatar variant="girl" />
            </motion.div>

            {/* Heart stays behind */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0,
              }}
              animate={{
                opacity: [0, 1, 1, 0.7],
                scale: [0, 1, 1.08, 1],
              }}
              transition={{
                duration: 2.5,
                delay: 5,
              }}
              className="absolute bottom-[77px] left-1/2 -translate-x-1/2"
            >
              <motion.div
                animate={{
                  y: [-3, -9, -3],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Heart
                  size={22}
                  strokeWidth={1}
                  className="fill-[#d97891]/15 text-[#d97891]"
                />
              </motion.div>
            </motion.div>

            {/* Goodbye line */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 1.3,
                delay: 6.8,
              }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2"
            >
              <p className="font-[family-name:'Cormorant_Garamond'] text-lg italic text-[#b98a98]">
                goodbye...
              </p>
            </motion.div>
          </motion.div>

          {/* Emotional text */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 7.3,
            }}
            className="max-w-md"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f4dce2] sm:text-3xl">
              And then we said goodbye.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#cda9b3] sm:text-base">
              Not knowing how long that goodbye would last.
            </p>
          </motion.div>

          {/* Distance */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1.4,
              delay: 8.5,
            }}
            className="mt-10"
          >
            <div className="flex items-center justify-center gap-2 text-[#d995a8]/70">
              <MapPin size={15} strokeWidth={1} />

              <span className="text-[10px] uppercase tracking-[0.35em]">
                Distance
              </span>
            </div>

            <p className="mt-2 font-[family-name:'Cormorant_Garamond'] text-5xl text-[#f0a6b8] sm:text-6xl">
              237 KM
            </p>
          </motion.div>

          {/* Final thought */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.3,
              delay: 9.8,
            }}
            className="mt-7 max-w-md"
          >
            <p className="text-sm leading-8 text-[#cda9b3] sm:text-base">
              That's the distance between us now.
            </p>

            <p className="mt-5 font-[family-name:'Cormorant_Garamond'] text-2xl italic leading-relaxed text-[#fff4f1] sm:text-3xl">
              But somehow...
              <br />
              you still don't feel far away.
            </p>
          </motion.div>

          {/* Continue */}

          <motion.button
            type="button"
            onClick={() => router.push("/chapters/chapter-09")}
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
              delay: 11,
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group mt-10 flex items-center cursor-pointer gap-3 rounded-full border border-[#d97891]/30 bg-[#4a1228]/20 px-7 py-3 text-sm font-light tracking-wide text-[#fff4f1] backdrop-blur-md transition-all duration-500 hover:border-[#d97891]/60 hover:bg-[#4a1228]/40"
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
   CITY BACKGROUND
========================================================= */

function CityBackground() {
  return (
    <svg
      viewBox="0 0 500 170"
      className="absolute bottom-5 left-1/2 h-40 w-[90%] -translate-x-1/2 opacity-50"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Buildings */}

      <path
        d="M20 150 V75 H75 V150
           M90 150 V50 H135 V150
           M150 150 V90 H185 V150
           M315 150 V80 H350 V150
           M365 150 V45 H420 V150
           M435 150 V72 H480 V150"
        fill="#321923"
        stroke="#d97891"
        strokeOpacity="0.12"
      />

      {/* Windows */}

      {[105, 118, 130, 378, 392, 405].map((x, index) => (
        <rect
          key={index}
          x={x}
          y={65 + (index % 2) * 18}
          width="5"
          height="7"
          rx="1"
          fill="#d97891"
          fillOpacity="0.15"
        />
      ))}

      {/* Ground */}

      <path
        d="M5 150 H495"
        stroke="#d97891"
        strokeOpacity="0.2"
      />
    </svg>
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
    <motion.div
      animate={{ y: [0, -2, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="h-20 w-14 sm:h-24 sm:w-16"
    >
      <svg
        viewBox="0 0 100 145"
        className="h-full w-full"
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
    </motion.div>
  );
}