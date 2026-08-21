"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Chapter02() {
  const router = useRouter();

  return (
    <main className="relative min-h-[100svh] w-full overflow-hidden text-[#f9e8ec]">
      <div className="relative z-10 flex min-h-[100svh] w-full items-center justify-center px-6 py-16">
        <div className="flex w-full max-w-3xl flex-col items-center text-center">

          {/* Chapter label */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-5 text-[10px] uppercase tracking-[0.45em] text-[#d995a8]/80 sm:text-xs"
          >
            Chapter Two
          </motion.p>

          {/* Title */}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 0.2,
            }}
            className="font-[family-name:'Cormorant_Garamond'] text-4xl font-medium tracking-tight text-[#f9e8ec] sm:text-6xl"
          >
            When The Distance Began
          </motion.h1>

          {/* Divider */}

          <motion.div
            initial={{
              scaleX: 0,
              opacity: 0,
            }}
            animate={{
              scaleX: 1,
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.8,
            }}
            className="my-7 h-px w-16 origin-center bg-[#d97891]/60"
          />

          {/* Timeline label */}

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1,
              delay: 1,
            }}
            className="text-xs uppercase tracking-[0.3em] text-[#d995a8]/70"
          >
            11th — 12th
          </motion.p>

          {/* =================================================
              DISTANCE SCENE
          ================================================= */}

          <div className="relative mt-14 h-44 w-full max-w-xl">

            {/* Connection line */}

            <motion.div
              initial={{
                width: "22%",
                opacity: 0.8,
              }}
              animate={{
                width: "72%",
                opacity: 0.35,
              }}
              transition={{
                duration: 2,
                delay: 1.6,
                ease: "easeInOut",
              }}
              className="absolute left-1/2 top-[58px] h-px -translate-x-1/2 bg-gradient-to-r from-[#d97891]/70 via-[#f0a6b8]/40 to-[#d97891]/70"
            />

            {/* Small glowing connection */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.5,
              }}
              animate={{
                opacity: [0, 0.7, 0.35],
                scale: [0.5, 1, 0.85],
              }}
              transition={{
                duration: 2.5,
                delay: 2.4,
                ease: "easeInOut",
              }}
              className="absolute left-1/2 top-[53px] -translate-x-1/2"
            >
              <Heart
                size={13}
                strokeWidth={1}
                className="fill-[#d97891]/20 text-[#d97891]"
              />
            </motion.div>

            {/* YOU */}

            <motion.div
              initial={{
                opacity: 0,
                x: 0,
              }}
              animate={{
                opacity: 1,
                x: "-20%",
              }}
              transition={{
                duration: 2,
                delay: 1.2,
                ease: "easeInOut",
              }}
              className="absolute left-[17%] top-0 flex flex-col items-center"
            >
              <SchoolAvatar variant="boy" />

              <p className="mt-3 font-[family-name:'Cormorant_Garamond'] text-lg text-[#f4d9df]">
                Me
              </p>
            </motion.div>

            {/* HER */}

            <motion.div
              initial={{
                opacity: 0,
                x: 0,
              }}
              animate={{
                opacity: 1,
                x: "20%",
              }}
              transition={{
                duration: 2,
                delay: 1.2,
                ease: "easeInOut",
              }}
              className="absolute right-[17%] top-0 flex flex-col items-center"
            >
              <SchoolAvatar variant="girl" />

              <p className="mt-3 font-[family-name:'Cormorant_Garamond'] text-lg text-[#f4d9df]">
                You
              </p>
            </motion.div>
          </div>

          {/* =================================================
              STORY
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1.2,
              delay: 3.2,
            }}
            className="mt-6 max-w-md"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-xl leading-relaxed text-[#f1dce1] sm:text-2xl">
              We had five years together.
            </p>

            <p className="mt-5 text-sm leading-7 text-[#cda9b3] sm:text-base">
              Then came 11th.
              <br />
              I moved to a different school.
            </p>
          </motion.div>

          {/* =================================================
              UNSPOKEN FEELINGS
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1.2,
              delay: 4.4,
            }}
            className="mt-9 max-w-md"
          >
            <p className="text-sm leading-7 text-[#cda9b3] sm:text-base">
              For the first time, we weren't sharing the
              <br className="hidden sm:block" />
              same classrooms anymore.
            </p>

            <p className="mt-6 font-[family-name:'Cormorant_Garamond'] text-2xl italic text-[#fff4f1] sm:text-3xl">
              But some feelings don't disappear with distance.
            </p>

            <p className="mt-4 text-xs uppercase tracking-[0.28em] text-[#d97891]/80">
              They simply remain unspoken.
            </p>
          </motion.div>

          {/* =================================================
              COLLEGE
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1.4,
              delay: 6,
            }}
            className="mt-12"
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#b98695]/70">
              And then...
            </p>

            <p className="mt-3 font-[family-name:'Cormorant_Garamond'] text-3xl text-[#f0a6b8] sm:text-4xl">
              College brought us together again.
            </p>
          </motion.div>

          {/* =================================================
              CONTINUE
          ================================================= */}

          <motion.button
            type="button"
            onClick={() => router.push("/chapters/chapter-03")}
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
              delay: 6.8,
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
   SCHOOL AVATAR
========================================================= */

function SchoolAvatar({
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
      className="relative h-28 w-20 sm:h-32 sm:w-24"
    >
      {/* Glow */}

      <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b94f70]/10 blur-2xl" />

      <svg
        viewBox="0 0 120 170"
        className="relative h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Head */}

        <ellipse
          cx="60"
          cy="51"
          rx="25"
          ry="28"
          fill="#dba58f"
        />

        {/* Hair */}

        {isBoy ? (
          <path
            d="M35 48 C35 22 48 13 62 15 C81 16 87 31 84 48 C77 40 72 37 65 37 C55 37 47 41 35 48Z"
            fill="#2b1720"
          />
        ) : (
          <path
            d="M31 54 C27 25 43 11 61 13 C83 14 92 31 88 58 C82 47 76 40 69 37 C59 33 45 38 31 54Z"
            fill="#351b27"
          />
        )}

        {/* Eyes */}

        <circle
          cx="51"
          cy="53"
          r="2"
          fill="#351b27"
        />

        <circle
          cx="69"
          cy="53"
          r="2"
          fill="#351b27"
        />

        {/* Smile */}

        <path
          d="M54 66 Q60 70 66 66"
          fill="none"
          stroke="#7d4652"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Neck */}

        <rect
          x="53"
          y="76"
          width="14"
          height="12"
          rx="5"
          fill="#dba58f"
        />

        {/* School shirt */}

        <path
          d="M40 84 Q60 76 80 84 L91 132 L29 132 Z"
          fill={isBoy ? "#354052" : "#71364c"}
        />

        {/* Collar */}

        <path
          d="M49 82 L60 96 L71 82"
          fill="none"
          stroke="#f0d5dc"
          strokeOpacity="0.45"
          strokeWidth="2"
        />

        {/* Arms */}

        <path
          d="M40 91 Q31 105 29 125"
          fill="none"
          stroke="#dba58f"
          strokeWidth="9"
          strokeLinecap="round"
        />

        <path
          d="M80 91 Q89 105 91 125"
          fill="none"
          stroke="#dba58f"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Legs */}

        <path
          d="M48 132 L46 160"
          stroke="#29303d"
          strokeWidth="13"
          strokeLinecap="round"
        />

        <path
          d="M72 132 L74 160"
          stroke="#29303d"
          strokeWidth="13"
          strokeLinecap="round"
        />

        {/* Shoes */}

        <ellipse
          cx="43"
          cy="161"
          rx="13"
          ry="5"
          fill="#1c1116"
        />

        <ellipse
          cx="77"
          cy="161"
          rx="13"
          ry="5"
          fill="#1c1116"
        />
      </svg>
    </motion.div>
  );
}