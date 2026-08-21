"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Chapter05() {
  const router = useRouter();

  return (
    <main className="relative min-h-[100svh] w-full overflow-hidden text-[#f9e8ec]">
      <div className="relative z-10 flex min-h-[100svh] w-full items-center justify-center px-6 py-16">
        <div className="flex w-full max-w-2xl flex-col items-center text-center">

          {/* Chapter */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-[10px] uppercase tracking-[0.45em] text-[#d995a8]/80 sm:text-xs"
          >
            Chapter Five
          </motion.p>

          {/* Seven days */}

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.4,
              delay: 0.8,
            }}
            className="mt-8 font-[family-name:'Cormorant_Garamond'] text-2xl italic text-[#cda9b3] sm:text-3xl"
          >
            Seven days later...
          </motion.p>

          {/* Date */}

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
              duration: 1.3,
              delay: 1.8,
            }}
            className="mt-7 font-[family-name:'Cormorant_Garamond'] text-4xl text-[#d97891] sm:text-5xl"
          >
            25 August 2016
          </motion.p>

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
              delay: 2.7,
            }}
            className="my-8 h-px w-16 bg-[#d97891]/60"
          />

          {/* Story */}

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
              delay: 3.2,
            }}
            className="max-w-md"
          >
            <p className="text-sm leading-8 text-[#cda9b3] sm:text-base">
              Seven days had passed since I finally told you
              how I felt.
            </p>

            <p className="mt-6 font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f7e2e7] sm:text-3xl">
              And then came the answer
              <br />
              I had been waiting for.
            </p>
          </motion.div>

          {/* Heart */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.4,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1.5,
              delay: 4.8,
              ease: "easeOut",
            }}
            className="relative mt-10"
          >
            {/* Glow */}

            <motion.div
              animate={{
                scale: [1, 1.35, 1],
                opacity: [0.25, 0.5, 0.25],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d97891]/20 blur-2xl"
            />

            {/* Heart */}

            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Heart
                size={42}
                strokeWidth={1}
                className="relative fill-[#d97891]/20 text-[#e889a0]"
              />
            </motion.div>
          </motion.div>

          {/* YES */}

          <motion.h1
            initial={{
              opacity: 0,
              scale: 0.8,
              y: 15,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 1.6,
              delay: 5.8,
              ease: "easeOut",
            }}
            className="mt-9 font-[family-name:'Cormorant_Garamond'] text-6xl font-semibold text-[#f0a6b8] sm:text-8xl"
          >
            You said YES.
          </motion.h1>

          {/* Emotional line */}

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
              duration: 1.3,
              delay: 7,
            }}
            className="mt-6 font-[family-name:'Cormorant_Garamond'] text-xl italic text-[#fff4f1] sm:text-2xl"
          >
            And that changed everything.
          </motion.p>

          {/* Final statement */}

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1.2,
              delay: 8,
            }}
            className="mt-8 max-w-md text-xs uppercase leading-7 tracking-[0.25em] text-[#b98695]/80"
          >
            From that day on,
            <br />
            it wasn't just you and me anymore.
            <br />
            It was us.
          </motion.p>

          {/* Continue */}

          <motion.button
            type="button"
            onClick={() => router.push("/chapters/chapter-06")}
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