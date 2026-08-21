"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Chapter03() {
  const router = useRouter();

  return (
    <main className="relative min-h-[100svh] w-full overflow-hidden text-[#f9e8ec]">
      <div className="relative z-10 flex min-h-[100svh] w-full items-center justify-center px-6 py-16">
        <div className="flex w-full max-w-3xl flex-col items-center text-center">

          {/* Chapter */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-5 text-[10px] uppercase tracking-[0.45em] text-[#d995a8]/80 sm:text-xs"
          >
            Chapter Three
          </motion.p>

          {/* Title */}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 0.2,
            }}
            className="font-[family-name:'Cormorant_Garamond'] text-5xl font-medium tracking-tight text-[#fff4f1] sm:text-7xl"
          >
            College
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

          {/* Reunion */}

          <motion.p
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1.2,
              delay: 1.2,
            }}
            className="max-w-md font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f4dce2] sm:text-3xl"
          >
            After those years of being apart,
            <br />
            somehow we were together again.
          </motion.p>

          {/* =================================================
              YOU + ME
          ================================================= */}

          <div className="relative mt-12 h-36 w-full max-w-md">

            {/* Soft connection */}

            <motion.div
              initial={{
                scaleX: 0,
                opacity: 0,
              }}
              animate={{
                scaleX: 1,
                opacity: 0.5,
              }}
              transition={{
                duration: 1.8,
                delay: 2,
              }}
              className="absolute left-1/2 top-[52px] h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#d97891] to-transparent"
            />

            {/* Me */}

            <motion.div
              initial={{
                opacity: 0,
                x: -30,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 1.4,
                delay: 2,
              }}
              className="absolute left-[12%] top-0 flex flex-col items-center"
            >
              <CollegeAvatar variant="boy" />

              <span className="mt-2 font-[family-name:'Cormorant_Garamond'] text-lg text-[#f4d9df]">
                Me
              </span>
            </motion.div>

            {/* Heart */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 1.2,
                delay: 2.8,
                ease: "easeOut",
              }}
              className="absolute left-1/2 top-[37px] -translate-x-1/2"
            >
              <motion.div
                animate={{
                  scale: [1, 1.12, 1],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Heart
                  size={18}
                  strokeWidth={1.2}
                  className="fill-[#d97891]/20 text-[#d97891]"
                />
              </motion.div>
            </motion.div>

            {/* You */}

            <motion.div
              initial={{
                opacity: 0,
                x: 30,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 1.4,
                delay: 2,
              }}
              className="absolute right-[12%] top-0 flex flex-col items-center"
            >
              <CollegeAvatar variant="girl" />

              <span className="mt-2 font-[family-name:'Cormorant_Garamond'] text-lg text-[#f4d9df]">
                You
              </span>
            </motion.div>
          </div>

          {/* Three years */}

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
              delay: 3.6,
            }}
            className="mt-8 max-w-md"
          >
            <p className="text-sm leading-7 text-[#cda9b3] sm:text-base">
              Three years in the same place.
              <br />
              We spent some really good days together.
            </p>
          </motion.div>

          {/* Feelings */}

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
              delay: 4.8,
            }}
            className="mt-10 max-w-lg"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-2xl italic leading-relaxed text-[#fff4f1] sm:text-3xl">
              And somewhere during those days,
              <br />
              the feelings that had stayed unspoken
              <br />
              finally became impossible to ignore.
            </p>
          </motion.div>

          {/* First year */}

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
              duration: 1.3,
              delay: 6.2,
            }}
            className="mt-12"
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#b98695]/70">
              First year of college
            </p>

            <p className="mt-4 font-[family-name:'Cormorant_Garamond'] text-3xl text-[#f0a6b8] sm:text-4xl">
              18 August 2016
            </p>

            <p className="mt-3 font-[family-name:'Cormorant_Garamond'] text-xl italic text-[#f9e8ec] sm:text-2xl">
              I finally told you.
            </p>
          </motion.div>

          {/* Continue */}

          <motion.button
            type="button"
            onClick={() => router.push("/chapters/chapter-04")}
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
              delay: 7,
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
   COLLEGE AVATAR
========================================================= */

function CollegeAvatar({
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
            d="M34 48 C34 22 49 12 64 15 C82 17 88 31 84 48 C76 39 68 36 59 38 C49 39 42 43 34 48Z"
            fill="#24151c"
          />
        ) : (
          <path
            d="M31 57 C27 27 42 11 61 13 C83 14 92 31 88 61 C82 48 76 40 68 37 C56 33 43 40 31 57Z"
            fill="#321923"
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

        {/* College clothing */}

        <path
          d="M40 84 Q60 76 80 84 L91 132 L29 132 Z"
          fill={isBoy ? "#292d3a" : "#6b3047"}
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