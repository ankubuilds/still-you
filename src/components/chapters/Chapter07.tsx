"use client";

import { motion } from "framer-motion";
import { Coffee, Heart, BookOpen, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Chapter07() {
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
            Chapter Seven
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
            The Little Things
          </motion.h1>

          {/* Divider */}

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              duration: 1,
              delay: 1.2,
            }}
            className="my-7 h-px w-16 bg-[#d97891]/60"
          />

          {/* Intro */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 1.6,
            }}
            className="max-w-md"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f4dce2] sm:text-3xl">
              It wasn't always about
              <br />
              the big moments.
            </p>

            <p className="mt-6 text-sm leading-8 text-[#cda9b3] sm:text-base">
              Sometimes it was just being around you.
              <br />
              Talking about nothing.
              <br />
              Laughing at things only we understood.
            </p>
          </motion.div>

          {/* =====================================================
              MEMORY SCENE
          ===================================================== */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.4,
              delay: 2.8,
            }}
            className="relative mt-10 h-64 w-full max-w-xl sm:h-72"
          >
            {/* Ambient glow */}

            <div className="absolute left-1/2 top-1/2 h-52 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8f3655]/10 blur-3xl" />

            {/* Ground */}

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 1.5,
                delay: 3.2,
              }}
              className="absolute bottom-8 left-1/2 h-px w-[82%] -translate-x-1/2 bg-[#d97891]/20"
            />

            {/* Floating memories */}

            <FloatingMemory
              icon={<BookOpen size={22} strokeWidth={1} />}
              className="left-[10%] top-10"
              delay={3.7}
              rotate={-8}
            />

            <FloatingMemory
              icon={<Coffee size={22} strokeWidth={1} />}
              className="right-[10%] top-16"
              delay={4}
              rotate={8}
            />

            <FloatingMemory
              icon={<Sparkles size={20} strokeWidth={1} />}
              className="left-[20%] top-2"
              delay={4.3}
              rotate={-5}
            />

            <FloatingMemory
              icon={<Heart size={19} strokeWidth={1} />}
              className="right-[22%] top-4"
              delay={4.5}
              rotate={6}
            />

            {/* Bench */}

            <CampusBench />

            {/* You */}

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1.3,
                delay: 4.8,
              }}
              className="absolute bottom-9 left-[27%] sm:left-[32%]"
            >
              <MiniAvatar variant="boy" />

              <p className="mt-1 font-[family-name:'Cormorant_Garamond'] text-sm text-[#dcb8c1]">
                Me
              </p>
            </motion.div>

            {/* You */}

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1.3,
                delay: 4.8,
              }}
              className="absolute bottom-9 right-[27%] sm:right-[32%]"
            >
              <MiniAvatar variant="girl" />

              <p className="mt-1 font-[family-name:'Cormorant_Garamond'] text-sm text-[#dcb8c1]">
                You
              </p>
            </motion.div>

            {/* Floating heart between them */}

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                delay: 5.4,
              }}
              className="absolute bottom-[76px] left-1/2 -translate-x-1/2"
            >
              <motion.div
                animate={{
                  y: [-3, -11, -3],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Heart
                  size={18}
                  strokeWidth={1}
                  className="fill-[#d97891]/20 text-[#e889a0]"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* More memories */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 5.8,
            }}
            className="max-w-md"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f7e2e7] sm:text-3xl">
              Spending ordinary days together...
              <br />
              and somehow making them feel special.
            </p>
          </motion.div>

          {/* Main emotional line */}

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.3,
              delay: 7,
            }}
            className="mt-10 max-w-lg"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-3xl italic leading-relaxed text-[#f0a6b8] sm:text-4xl">
              Those little moments became
              <br />
              my favourite memories.
            </p>
          </motion.div>

          {/* Closing */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 8.2,
            }}
            className="mt-8 max-w-md text-sm leading-8 text-[#cda9b3] sm:text-base"
          >
            And I didn't know then...
            <br />
            how much I would miss them.
          </motion.p>

          {/* Continue */}

          <motion.button
            type="button"
            onClick={() => router.push("/chapters/chapter-08")}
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
              delay: 9,
            }}
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.97,
            }}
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
   FLOATING MEMORY
========================================================= */

function FloatingMemory({
  icon,
  className,
  delay,
  rotate,
}: {
  icon: React.ReactNode;
  className: string;
  delay: number;
  rotate: number;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.7,
        rotate: rotate - 8,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        rotate: rotate,
        y: [-3, -10, -3],
      }}
      transition={{
        opacity: {
          duration: 0.8,
          delay,
        },
        scale: {
          duration: 0.8,
          delay,
        },
        rotate: {
          duration: 0.8,
          delay,
        },
        y: {
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className={`absolute ${className} flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d97891]/15 bg-[#4a1228]/15 text-[#d995a8]/60 backdrop-blur-sm`}
    >
      {icon}
    </motion.div>
  );
}

/* =========================================================
   CAMPUS BENCH
========================================================= */

function CampusBench() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1.2,
        delay: 3.4,
      }}
      className="absolute bottom-12 left-1/2 -translate-x-1/2"
    >
      <svg
        viewBox="0 0 180 100"
        className="h-28 w-52 sm:h-32 sm:w-60"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Back */}

        <rect
          x="35"
          y="25"
          width="110"
          height="10"
          rx="4"
          fill="#6e394c"
          fillOpacity="0.7"
          stroke="#d97891"
          strokeOpacity="0.2"
        />

        {/* Seat */}

        <rect
          x="25"
          y="50"
          width="130"
          height="10"
          rx="4"
          fill="#71394b"
          fillOpacity="0.75"
          stroke="#d97891"
          strokeOpacity="0.2"
        />

        {/* Legs */}

        <path
          d="M38 60 L32 88"
          stroke="#5a3040"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M142 60 L148 88"
          stroke="#5a3040"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Small decorative line */}

        <path
          d="M45 42 H135"
          stroke="#d97891"
          strokeOpacity="0.15"
          strokeWidth="2"
        />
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