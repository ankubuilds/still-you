"use client";

import { motion } from "framer-motion";
import { ArrowDown, Heart } from "lucide-react";

import { useRouter } from "next/navigation";

export default function Chapter01() {
  const router = useRouter();
  return (
    <main className="relative min-h-screen overflow-hidden text-[#f9e8ec]">
      

      {/* =====================================================
          CHAPTER CONTENT
      ===================================================== */}

      <section className="relative z-10 flex min-h-screen flex-col items-center px-6 py-16 text-center sm:px-10 sm:py-20">

        {/* Chapter label */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-5 text-[10px] uppercase tracking-[0.45em] text-[#d995a8]/80 sm:text-xs"
        >
          Chapter One
        </motion.p>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif text-4xl font-medium tracking-tight text-[#f9e8ec] sm:text-6xl"
        >
          Where It All Began
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 80, opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="my-7 h-px bg-[#d97891]/50"
        />

        {/* Sixth class */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="text-sm tracking-[0.3em] text-[#d995a8]/80"
        >
          SIXTH CLASS
        </motion.p>

        {/* =================================================
            CHARACTERS
        ================================================= */}

        <div className="mt-14 flex items-end justify-center gap-8 sm:gap-20">

          {/* You */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="flex flex-col items-center"
          >
            <YoungAvatar variant="boy" />

            <p className="mt-4 font-serif text-lg text-[#f4d9df]">
              Me
            </p>
          </motion.div>

          {/* Heart */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 1.5,
              type: "spring",
            }}
            className="mb-12"
          >
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Heart
                size={18}
                strokeWidth={1.3}
                className="fill-[#b94f70]/20 text-[#d97891]"
              />
            </motion.div>
          </motion.div>

          {/* Her */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="flex flex-col items-center"
          >
            <YoungAvatar variant="girl" />

            <p className="mt-4 font-serif text-lg text-[#f4d9df]">
              You
            </p>
          </motion.div>

        </div>

        {/* =================================================
            STORY
        ================================================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mt-14 max-w-md"
        >
          <p className="font-serif text-xl leading-relaxed text-[#f1dce1] sm:text-2xl">
            Two kids.
            <br />
            One classroom.
          </p>

          <p className="mt-5 text-sm leading-7 text-[#cda9b3] sm:text-base">
            And a story neither of us knew
            <br className="hidden sm:block" />
            was beginning.
          </p>
        </motion.div>

        {/* =================================================
            CONTINUE
        ================================================= */}

        {/* =================================================
    CONTINUE BUTTON
================================================= */}
{/* =================================================
    CONTINUE BUTTON
================================================= */}

<motion.button
  type="button"
  onClick={() => router.push("/chapters/chapter-02")}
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
    delay: 3,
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

      </section>
    </main>
  );
}

/* =========================================================
   YOUNG AVATAR
========================================================= */

function YoungAvatar({
  variant,
}: {
  variant: "boy" | "girl";
}) {
  const isBoy = variant === "boy";

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="relative h-32 w-24 sm:h-40 sm:w-28"
    >
      {/* Avatar glow */}
      <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b94f70]/10 blur-2xl" />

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
        <circle cx="51" cy="53" r="2" fill="#351b27" />
        <circle cx="69" cy="53" r="2" fill="#351b27" />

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

        {/* Shirt */}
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