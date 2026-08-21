"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Opening() {
  const router = useRouter();

  const handleBegin = () => {
    router.push("/chapters/chapter-01");
  };

  return (
    <main className="relative min-h-[100svh] w-full overflow-hidden">
      {/* =========================================================
          CONTENT
      ========================================================= */}

      <div className="relative z-10 flex min-h-[100svh] w-full items-center justify-center px-6">
        <div className="flex w-full max-w-3xl flex-col items-center text-center">

          {/* Small introduction */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.4,
              ease: "easeOut",
            }}
            className="mb-6 text-xs uppercase tracking-[0.35em] text-[#d97891]"
          >
            A little story about us
          </motion.p>

          {/* 10 Years */}

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.5,
              delay: 0.4,
              ease: "easeOut",
            }}
            className="font-[family-name:'Cormorant_Garamond'] text-6xl font-medium leading-[0.9] tracking-tight text-[#fff4f1] sm:text-8xl"
          >
            10 Years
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
              delay: 1.2,
              ease: "easeOut",
            }}
            className="my-7 h-px w-16 origin-center bg-[#d97891]/60"
          />

          {/* Supporting text */}

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1.2,
              delay: 1.7,
            }}
            className="max-w-md text-base font-light leading-relaxed text-[#cdb8bd] sm:text-lg"
          >
            So many memories.
            <br />
            So many versions of us.
          </motion.p>

          {/* And somehow */}

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1.5,
              delay: 3,
            }}
            className="mt-10 font-[family-name:'Cormorant_Garamond'] text-4xl italic text-[#fff4f1] sm:text-5xl"
          >
            And somehow...
          </motion.p>

          {/* Still You */}

          <motion.h2
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1.8,
              delay: 4.2,
              ease: "easeOut",
            }}
            className="mt-3 font-[family-name:'Cormorant_Garamond'] text-6xl font-semibold text-[#f0a6b8] sm:text-8xl"
          >
            Still You.
          </motion.h2>

          {/* Begin button */}

          <motion.button
            type="button"
            onClick={handleBegin}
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
              delay: 5.8,
            }}
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="group mt-14 cursor-pointer flex items-center gap-3 rounded-full border border-[#d97891]/30 bg-[#4a1228]/20 px-6 py-3 text-sm font-light tracking-wide text-[#fff4f1] backdrop-blur-md transition-all duration-500 hover:border-[#d97891]/60 hover:bg-[#4a1228]/40"
          >
            <span>Begin our story</span>

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </motion.button>

        </div>
      </div>
    </main>
  );
}