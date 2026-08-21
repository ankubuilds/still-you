"use client";

import { motion } from "framer-motion";
import { Coffee, Heart, BookOpen } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Chapter06() {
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
            Chapter Six
          </motion.p>

          {/* Title */}

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.3,
              delay: 0.4,
            }}
            className="mt-5 font-[family-name:'Cormorant_Garamond'] text-5xl font-medium tracking-tight text-[#fff4f1] sm:text-7xl"
          >
            Three Beautiful Years
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              duration: 1,
              delay: 1.2,
            }}
            className="my-7 h-px w-16 bg-[#d97891]/60"
          />

          {/* Opening text */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 1.6,
            }}
            className="max-w-md"
          >
            <p className="text-sm leading-8 text-[#cda9b3] sm:text-base">
              After you said yes,
              <br />
              college wasn't just college anymore.
            </p>

            <p className="mt-5 font-[family-name:'Cormorant_Garamond'] text-2xl italic leading-relaxed text-[#fff4f1] sm:text-3xl">
              It became our little world.
            </p>
          </motion.div>

          {/* =====================================================
              ILLUSTRATED COLLEGE SCENE
          ===================================================== */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.5,
              delay: 2.7,
            }}
            className="relative mt-10 h-64 w-full max-w-xl sm:h-72"
          >
            {/* Background glow */}

            <div className="absolute left-1/2 top-1/2 h-52 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8f3655]/10 blur-3xl" />

            {/* Campus ground */}

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 1.5,
                delay: 3,
              }}
              className="absolute bottom-8 left-1/2 h-px w-[85%] -translate-x-1/2 bg-[#d97891]/20"
            />

            {/* College building */}

            <CollegeBuilding />

            {/* Left tree */}

            <CampusTree className="left-[4%] bottom-8" />

            {/* Right tree */}

            <CampusTree className="right-[4%] bottom-8 scale-x-[-1]" />

            {/* Books */}

            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1,
                delay: 4,
              }}
              className="absolute bottom-12 left-[10%] hidden sm:block"
            >
              <BookOpen
                size={28}
                strokeWidth={1}
                className="text-[#d995a8]/60"
              />
            </motion.div>

            {/* Coffee */}

            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1,
                delay: 4.2,
              }}
              className="absolute bottom-12 right-[10%] hidden sm:block"
            >
              <Coffee
                size={27}
                strokeWidth={1}
                className="text-[#d995a8]/60"
              />
            </motion.div>

            {/* YOU */}

            <motion.div
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1.3,
                delay: 4.4,
              }}
              className="absolute bottom-4 left-[25%] sm:left-[30%]"
            >
              <MiniAvatar variant="boy" />

              <p className="mt-1 font-[family-name:'Cormorant_Garamond'] text-sm text-[#dcb8c1]">
                Me
              </p>
            </motion.div>

            {/* Heart */}

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                delay: 5,
              }}
              className="absolute bottom-[74px] left-1/2 -translate-x-1/2"
            >
              <motion.div
                animate={{
                  y: [-3, -10, -3],
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Heart
                  size={20}
                  strokeWidth={1}
                  className="fill-[#d97891]/20 text-[#e889a0]"
                />
              </motion.div>
            </motion.div>

            {/* HER */}

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1.3,
                delay: 4.4,
              }}
              className="absolute bottom-4 right-[25%] sm:right-[30%]"
            >
              <MiniAvatar variant="girl" />

              <p className="mt-1 font-[family-name:'Cormorant_Garamond'] text-sm text-[#dcb8c1]">
                You
              </p>
            </motion.div>
          </motion.div>

          {/* Memories */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 5.5,
            }}
            className="mt-2 max-w-md"
          >
            <p className="text-sm leading-8 text-[#cda9b3] sm:text-base">
              Classes.
              <br />
              Conversations.
              <br />
              Silly little moments.
              <br />
              And memories I still carry.
            </p>
          </motion.div>

          {/* Three years */}

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.3,
              delay: 6.8,
            }}
            className="mt-10"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-4xl text-[#f0a6b8] sm:text-5xl">
              Three years.
            </p>

            <p className="mt-3 font-[family-name:'Cormorant_Garamond'] text-xl italic text-[#fff4f1] sm:text-2xl">
              And somehow, they still don't feel long enough.
            </p>
          </motion.div>

          {/* Continue */}

          <motion.button
            type="button"
            onClick={() => router.push("/chapters/chapter-07")}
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
              delay: 8,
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
   COLLEGE BUILDING
========================================================= */

function CollegeBuilding() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1.2,
        delay: 3.2,
      }}
      className="absolute left-1/2 top-3 -translate-x-1/2"
    >
      <svg
        viewBox="0 0 260 150"
        className="h-32 w-56 sm:h-40 sm:w-72"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Glow */}

        <rect
          x="30"
          y="45"
          width="200"
          height="82"
          rx="4"
          fill="#5a2338"
          fillOpacity="0.25"
          stroke="#d97891"
          strokeOpacity="0.25"
        />

        {/* Roof */}

        <path
          d="M20 47 L130 12 L240 47 Z"
          fill="#321723"
          stroke="#d97891"
          strokeOpacity="0.4"
          strokeWidth="2"
        />

        {/* Center entrance */}

        <path
          d="M105 127 V77 Q130 58 155 77 V127"
          fill="#24131c"
          stroke="#d97891"
          strokeOpacity="0.3"
        />

        {/* Windows */}

        {[48, 76, 184, 212].map((x) => (
          <rect
            key={x}
            x={x}
            y="67"
            width="20"
            height="28"
            rx="2"
            fill="#e7a5b7"
            fillOpacity="0.09"
            stroke="#d97891"
            strokeOpacity="0.25"
          />
        ))}

        {/* Pillars */}

        {[38, 91, 161, 214].map((x) => (
          <rect
            key={x}
            x={x}
            y="48"
            width="5"
            height="78"
            fill="#d9a1b0"
            fillOpacity="0.18"
          />
        ))}

        {/* Sign */}

        <rect
          x="91"
          y="34"
          width="78"
          height="20"
          rx="3"
          fill="#351925"
          stroke="#d97891"
          strokeOpacity="0.35"
        />

        <text
          x="130"
          y="48"
          textAnchor="middle"
          fill="#f1cbd4"
          fontSize="8"
          letterSpacing="2"
        >
          COLLEGE
        </text>
      </svg>
    </motion.div>
  );
}

/* =========================================================
   CAMPUS TREE
========================================================= */

function CampusTree({
  className = "",
}: {
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 1.2,
        delay: 3.8,
      }}
      className={`absolute ${className}`}
    >
      <svg
        viewBox="0 0 70 120"
        className="h-28 w-16"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M35 65 Q30 88 32 115"
          fill="none"
          stroke="#8c5968"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <circle cx="23" cy="43" r="20" fill="#71334b" fillOpacity="0.55" />
        <circle cx="43" cy="38" r="22" fill="#7e3b53" fillOpacity="0.55" />
        <circle cx="35" cy="22" r="19" fill="#91445f" fillOpacity="0.5" />
      </svg>
    </motion.div>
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
      animate={{
        y: [0, -3, 0],
      }}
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