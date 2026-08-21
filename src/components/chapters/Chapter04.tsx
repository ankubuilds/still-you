"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Chapter04() {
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
            Chapter Four
          </motion.p>

          {/* Date */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 0.5,
            }}
            className="mt-6 font-[family-name:'Cormorant_Garamond'] text-2xl text-[#d97891] sm:text-3xl"
          >
            18 August 2016
          </motion.p>

          {/* Title */}

          <motion.h1
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1.4,
              delay: 1,
            }}
            className="mt-5 font-[family-name:'Cormorant_Garamond'] text-5xl font-medium tracking-tight text-[#fff4f1] sm:text-7xl"
          >
            The Question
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
              delay: 1.8,
            }}
            className="my-8 h-px w-16 bg-[#d97891]/60"
          />

          {/* First line */}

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
              delay: 2.2,
            }}
            className="font-[family-name:'Cormorant_Garamond'] text-xl leading-relaxed text-[#f1dce1] sm:text-2xl"
          >
            First year of college.
          </motion.p>

          {/* Story */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1.4,
              delay: 3,
            }}
            className="mt-9 max-w-md"
          >
            <p className="text-sm leading-8 text-[#cda9b3] sm:text-base">
              I had carried those feelings for long enough.
              <br />
              Maybe I was nervous.
              <br />
              Maybe I didn't know what your answer would be.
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
              delay: 4.4,
              ease: "easeOut",
            }}
            className="relative mt-10"
          >
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Heart
                size={30}
                strokeWidth={1}
                className="fill-[#d97891]/10 text-[#d97891]"
              />
            </motion.div>

            <div className="absolute left-1/2 top-1/2 -z-10 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d97891]/10 blur-xl" />
          </motion.div>

          {/* The decision */}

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
              delay: 5.1,
            }}
            className="mt-8 max-w-md font-[family-name:'Cormorant_Garamond'] text-2xl italic leading-relaxed text-[#fff4f1] sm:text-3xl"
          >
            But I knew one thing...
          </motion.p>

          <motion.p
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
              delay: 6,
            }}
            className="mt-4 font-[family-name:'Cormorant_Garamond'] text-3xl text-[#f0a6b8] sm:text-4xl"
          >
            I had to tell you.
          </motion.p>

          {/* Final line */}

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
              delay: 7,
            }}
            className="mt-7 text-xs uppercase tracking-[0.3em] text-[#b98695]/80"
          >
            So I did.
          </motion.p>

          {/* Continue */}

          <motion.button
            type="button"
            onClick={() => router.push("/chapters/chapter-05")}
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
              delay: 7.8,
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