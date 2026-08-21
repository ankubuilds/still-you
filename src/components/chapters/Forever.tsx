"use client";

import { motion } from "framer-motion";
import { Heart, Home, Sparkles } from "lucide-react";

export default function Forever() {
  return (
    <main className="relative min-h-[100svh] w-full overflow-hidden text-[#f9e8ec]">
      {/* Soft background glow */}

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7f2948]/10 blur-[120px]" />

      {/* Floating particles */}

      <FloatingParticles />

      <div className="relative z-10 flex min-h-[100svh] w-full items-center justify-center px-6 py-20">
        <div className="flex w-full max-w-2xl flex-col items-center text-center">

          {/* Small heading */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="text-[10px] uppercase tracking-[0.5em] text-[#d995a8]/75 sm:text-xs"
          >
            Our next chapter
          </motion.p>

          {/* Date */}

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.2,
              delay: 0.8,
            }}
            className="mt-6 font-[family-name:'Cormorant_Garamond'] text-xl italic text-[#b98292] sm:text-2xl"
          >
            25 · 08 · 2026
          </motion.p>

          {/* Main title */}

          <motion.h1
            initial={{
              opacity: 0,
              scale: 0.92,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 1.6,
              delay: 1.3,
              ease: "easeOut",
            }}
            className="mt-7 font-[family-name:'Cormorant_Garamond'] text-6xl font-medium leading-none text-[#fff4f1] sm:text-8xl"
          >
            Forever
          </motion.h1>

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
              delay: 2.4,
            }}
            className="my-8 h-px w-16 bg-[#d97891]/60"
          />

          {/* Opening */}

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
              duration: 1.3,
              delay: 2.8,
            }}
            className="max-w-lg"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f4dce2] sm:text-3xl">
              Ten years ago,
              <br />
              we became "us."
            </p>

            <p className="mt-7 text-sm leading-8 text-[#cda9b3] sm:text-base">
              From two kids in 6th class
              <br />
              to the people we are today.
            </p>
          </motion.div>

          {/* =====================================================
              FUTURE SCENE
          ===================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1.5,
              delay: 4.2,
            }}
            className="relative mt-14 h-[300px] w-full max-w-xl sm:h-[340px]"
          >
            <FutureHome />
          </motion.div>

          {/* Future words */}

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
              duration: 1.3,
              delay: 6.5,
            }}
            className="max-w-lg"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f4dce2] sm:text-3xl">
              We've already shared
              <br />
              so many chapters.
            </p>

            <p className="mt-7 font-[family-name:'Cormorant_Garamond'] text-3xl leading-relaxed text-[#d995a8] sm:text-4xl">
              And if life lets us...
            </p>
          </motion.div>

          {/* One home */}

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
              duration: 1.3,
              delay: 8,
            }}
            className="mt-10 space-y-2 font-[family-name:'Cormorant_Garamond'] text-3xl text-[#fff4f1] sm:text-4xl"
          >
            <p>one home.</p>
            <p>one family.</p>
            <p>one lifetime together.</p>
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
              duration: 1,
              delay: 9.8,
            }}
            className="my-10"
          >
            <motion.div
              animate={{
                scale: [1, 1.12, 1],
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Heart
                size={30}
                strokeWidth={1}
                className="fill-[#d97891]/15 text-[#e889a0]"
              />
            </motion.div>
          </motion.div>

          {/* Main message */}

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
              duration: 1.5,
              delay: 10.7,
            }}
            className="max-w-xl"
          >
            <p className="text-sm leading-8 text-[#cda9b3] sm:text-base">
              I don't know what forever will look like.
              <br />
              I don't know where life will take us.
            </p>

            <p className="mt-7 font-[family-name:'Cormorant_Garamond'] text-3xl leading-relaxed text-[#f4dce2] sm:text-4xl">
              But I know who
              <br />
              I want beside me.
            </p>

            <motion.p
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 1.2,
                delay: 12.5,
              }}
              className="mt-7 font-[family-name:'Cormorant_Garamond'] text-5xl font-semibold text-[#f0a6b8] sm:text-7xl"
            >
              You.
            </motion.p>
          </motion.div>

          {/* =====================================================
              THANK YOU
          ===================================================== */}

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
              duration: 1.4,
              delay: 14,
            }}
            className="mt-16 max-w-lg"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f4dce2] sm:text-3xl">
              Thank you for every memory
              <br />
              we've already made.
            </p>

            <p className="mt-7 font-[family-name:'Cormorant_Garamond'] text-2xl italic leading-relaxed text-[#d995a8] sm:text-3xl">
              And thank you for every memory
              <br />
              still waiting for us.
            </p>
          </motion.div>

          {/* =====================================================
              FINAL WORDS
          ===================================================== */}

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
              duration: 1.5,
              delay: 16,
            }}
            className="mt-16"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-5xl font-semibold text-[#fff4f1] sm:text-7xl">
              Still You.
            </p>

            <p className="mt-3 font-[family-name:'Cormorant_Garamond'] text-3xl italic text-[#f0a6b8] sm:text-4xl">
              Always You.
            </p>
          </motion.div>

          {/* Final heart */}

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
              duration: 1,
              delay: 17.5,
            }}
            className="mt-8"
          >
            <Heart
              size={20}
              strokeWidth={1}
              className="fill-[#d97891]/20 text-[#d97891]"
            />
          </motion.div>

          {/* Signature */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1.2,
              delay: 18.5,
            }}
            className="mt-12"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-xl italic text-[#a87886]">
              — From someone who still chooses you
            </p>
          </motion.div>

          {/* Ending */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1.3,
              delay: 20,
            }}
            className="mt-14 flex flex-col items-center"
          >
            <div className="mb-5 flex items-center gap-3 text-[#9e6d7b]">
              <Sparkles size={12} strokeWidth={1} />
              <span className="text-[9px] uppercase tracking-[0.4em]">
                Our story
              </span>
              <Sparkles size={12} strokeWidth={1} />
            </div>

            <p className="font-[family-name:'Cormorant_Garamond'] text-xl italic text-[#b98292]">
              doesn't end here.
            </p>
            <motion.button
  type="button"
  onClick={() => {
    window.location.href = "/";
  }}
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 1,
    delay: 21,
  }}
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
  className="group mt-10 flex items-center cursor-pointer gap-3 rounded-full border border-[#d97891]/30 bg-[#4a1228]/20 px-7 py-3 text-sm font-light tracking-wide text-[#fff4f1] backdrop-blur-md transition-all duration-500 hover:border-[#d97891]/60 hover:bg-[#4a1228]/40"
>
  <span>Read our story again</span>

  <span className="transition-transform duration-300 group-hover:-translate-x-1">
    ↻
  </span>
</motion.button>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

/* =========================================================
   FUTURE HOME SCENE
========================================================= */

function FutureHome() {
  return (
    <div className="absolute inset-0">

      {/* Moon */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
        }}
        animate={{
          opacity: 0.7,
          scale: 1,
        }}
        transition={{
          duration: 2,
          delay: 0.5,
        }}
        className="absolute right-[16%] top-[8%] h-12 w-12 rounded-full bg-[#e7cbd0]/20 blur-[1px] sm:h-14 sm:w-14"
      />

      {/* Stars */}

      {[
        ["12%", "15%"],
        ["24%", "28%"],
        ["72%", "17%"],
        ["84%", "32%"],
        ["10%", "55%"],
        ["90%", "62%"],
        ["31%", "10%"],
        ["64%", "38%"],
      ].map(([left, top], index) => (
        <motion.div
          key={index}
          style={{
            left,
            top,
          }}
          className="absolute"
          animate={{
            opacity: [0.15, 0.75, 0.15],
            scale: [0.8, 1.15, 0.8],
          }}
          transition={{
            duration: 2.5 + index * 0.25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.2,
          }}
        >
          <Sparkles
            size={index % 3 === 0 ? 11 : 7}
            strokeWidth={1}
            className="text-[#d995a8]/50"
          />
        </motion.div>
      ))}

      {/* Ground */}

      <motion.div
        initial={{
          scaleX: 0,
        }}
        animate={{
          scaleX: 1,
        }}
        transition={{
          duration: 2,
          delay: 1,
        }}
        className="absolute bottom-10 left-1/2 h-px w-[75%] -translate-x-1/2 bg-[#d97891]/20"
      />

      {/* Left path */}

      <motion.div
        initial={{
          width: 0,
        }}
        animate={{
          width: "24%",
        }}
        transition={{
          duration: 2,
          delay: 1.3,
        }}
        className="absolute bottom-[11px] left-[17%] h-px origin-left bg-[#d97891]/25"
      />

      {/* Right path */}

      <motion.div
        initial={{
          width: 0,
        }}
        animate={{
          width: "24%",
        }}
        transition={{
          duration: 2,
          delay: 1.3,
        }}
        className="absolute bottom-[11px] right-[17%] h-px origin-right bg-[#d97891]/25"
      />

      {/* Home */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
          scale: 0.85,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 1.8,
          delay: 2.3,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="relative">

          {/* Home glow */}

          <motion.div
            animate={{
              opacity: [0.15, 0.4, 0.15],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -inset-12 rounded-full bg-[#d99b6d]/15 blur-3xl"
          />

          <div className="relative flex h-32 w-36 items-end justify-center">
            <Home
              size={100}
              strokeWidth={0.65}
              className="text-[#c98575]/60"
            />

            {/* Door */}

            <motion.div
              animate={{
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute bottom-[18px] left-1/2 h-10 w-5 -translate-x-1/2 rounded-t-sm bg-[#d9a06d]/40"
            />

            {/* Window */}

            <motion.div
              animate={{
                opacity: [0.25, 0.65, 0.25],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: 0.5,
              }}
              className="absolute bottom-[39px] left-[29%] h-4 w-4 rounded-sm bg-[#d9a06d]/40"
            />

            <motion.div
              animate={{
                opacity: [0.25, 0.65, 0.25],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: 1,
              }}
              className="absolute bottom-[39px] right-[29%] h-4 w-4 rounded-sm bg-[#d9a06d]/40"
            />
          </div>
        </div>
      </motion.div>

      {/* Left person */}

      <motion.div
        initial={{
          opacity: 0,
          x: -25,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          duration: 1.5,
          delay: 3.2,
        }}
        className="absolute bottom-9 left-[17%]"
      >
        <Person variant="boy" />
      </motion.div>

      {/* Right person */}

      <motion.div
        initial={{
          opacity: 0,
          x: 25,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          duration: 1.5,
          delay: 3.2,
        }}
        className="absolute bottom-9 right-[17%]"
      >
        <Person variant="girl" />
      </motion.div>

      {/* Floating heart */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -8, 0],
        }}
        transition={{
          opacity: {
            duration: 1,
            delay: 4.2,
          },
          scale: {
            duration: 1,
            delay: 4.2,
          },
          y: {
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="absolute left-1/2 top-[30%] -translate-x-1/2"
      >
        <Heart
          size={20}
          strokeWidth={1}
          className="fill-[#d97891]/15 text-[#e889a0]"
        />
      </motion.div>

      {/* Roses */}

      <Rose left="7%" bottom="12%" delay={1} />
      <Rose left="90%" bottom="16%" delay={1.7} />
      <Rose left="25%" bottom="4%" delay={2.2} />
      <Rose left="76%" bottom="6%" delay={2.8} />
    </div>
  );
}

/* =========================================================
   PERSON
========================================================= */

function Person({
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
    >
      <svg
        viewBox="0 0 100 145"
        className="h-24 w-16 sm:h-28 sm:w-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse
          cx="50"
          cy="38"
          rx="19"
          ry="22"
          fill="#dba58f"
        />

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

        <circle cx="43" cy="40" r="1.7" fill="#351b27" />
        <circle cx="57" cy="40" r="1.7" fill="#351b27" />

        <path
          d="M45 49 Q50 52 55 49"
          fill="none"
          stroke="#7d4652"
          strokeWidth="1"
          strokeLinecap="round"
        />

        <path
          d="M32 65 Q50 58 68 65 L76 112 L24 112 Z"
          fill={isBoy ? "#292d3a" : "#6b3047"}
        />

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

/* =========================================================
   ROSE
========================================================= */

function Rose({
  left,
  bottom,
  delay,
}: {
  left: string;
  bottom: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0,
      }}
      animate={{
        opacity: [0.3, 0.7, 0.3],
        scale: [0.9, 1.05, 0.9],
        y: [0, -6, 0],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        left,
        bottom,
      }}
      className="absolute"
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 30 30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M15 8 C8 2 2 7 7 13 C9 16 12 18 15 21 C18 18 21 16 23 13 C28 7 22 2 15 8Z"
          fill="#b95770"
          fillOpacity="0.45"
        />

        <path
          d="M15 8 C12 12 12 17 15 21 C18 17 18 12 15 8Z"
          fill="#d97891"
          fillOpacity="0.45"
        />

        <path
          d="M15 20 C14 23 13 26 13 29"
          stroke="#62805c"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
      </svg>
    </motion.div>
  );
}

/* =========================================================
   FLOATING PARTICLES
========================================================= */

function FloatingParticles() {
  const particles = [
    [8, 20],
    [17, 68],
    [28, 32],
    [38, 82],
    [52, 15],
    [66, 72],
    [76, 25],
    [89, 55],
    [94, 84],
    [11, 91],
    [44, 55],
    [82, 90],
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map(([left, top], index) => (
        <motion.span
          key={index}
          style={{
            left: `${left}%`,
            top: `${top}%`,
          }}
          animate={{
            y: [0, -18, 0],
            opacity: [0.08, 0.35, 0.08],
          }}
          transition={{
            duration: 4 + index * 0.25,
            repeat: Infinity,
            delay: index * 0.25,
            ease: "easeInOut",
          }}
          className="absolute h-1 w-1 rounded-full bg-[#d97891]"
        />
      ))}
    </div>
  );
}