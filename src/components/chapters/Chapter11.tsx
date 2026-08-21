"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Chapter11() {
  const router = useRouter();

  const [needsMoment, setNeedsMoment] = useState(false);

  return (
    <main className="relative min-h-[100svh] w-full overflow-hidden text-[#f9e8ec]">

      {/* =========================================================
          SOFT BACKGROUND
      ========================================================= */}

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7f2948]/10 blur-[120px]" />

      {/* Floating particles */}

      <FloatingParticles />

      {/* =========================================================
          CONTENT
      ========================================================= */}

      <div className="relative z-10 flex min-h-[100svh] w-full items-center justify-center px-6 py-16">
        <div className="flex w-full max-w-2xl flex-col items-center text-center">

          {/* =====================================================
              CHAPTER LABEL
          ===================================================== */}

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
            }}
            className="text-[10px] uppercase tracking-[0.45em] text-[#d995a8]/80 sm:text-xs"
          >
            Chapter Eleven
          </motion.p>

          {/* =====================================================
              TITLE
          ===================================================== */}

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
              delay: 0.7,
            }}
            className="mt-7 font-[family-name:'Cormorant_Garamond'] text-6xl font-medium text-[#fff4f1] sm:text-8xl"
          >
            Forever?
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
              delay: 1.6,
            }}
            className="my-8 h-px w-16 bg-[#d97891]/60"
          />

          {/* =====================================================
              OPENING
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
              duration: 1.2,
              delay: 2,
            }}
            className="max-w-lg"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f4dce2] sm:text-3xl">
              We've already written
              <br />
              ten years of our story.
            </p>

            <p className="mt-7 text-sm leading-8 text-[#cda9b3] sm:text-base">
              We've grown up together.
              <br />
              We've changed.
              <br />
              We've been apart.
              <br />
              We've found our way back.
            </p>
          </motion.div>

          {/* =====================================================
              HEART
          ===================================================== */}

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
              delay: 4.5,
            }}
            className="my-10"
          >
            <motion.div
              animate={{
                y: [-4, -10, -4],
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 2.8,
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

          {/* =====================================================
              STILL YOU
          ===================================================== */}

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
              delay: 5,
            }}
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-3xl italic leading-relaxed text-[#f0a6b8] sm:text-4xl">
              And through all of it...
            </p>

            <motion.p
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 1.2,
                delay: 6,
              }}
              className="mt-4 font-[family-name:'Cormorant_Garamond'] text-5xl font-semibold text-[#fff4f1] sm:text-7xl"
            >
              it's still you.
            </motion.p>
          </motion.div>

          {/* =====================================================
              PERSONAL MESSAGE
          ===================================================== */}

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
              duration: 1.3,
              delay: 7.3,
            }}
            className="mt-12 max-w-lg"
          >
            <p className="text-sm leading-8 text-[#cda9b3] sm:text-base">
              I don't know what every tomorrow will bring.
            </p>

            <p className="mt-6 font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f4dce2] sm:text-3xl">
              But if I get to choose
              <br />
              who I want beside me...
            </p>

            <motion.p
              initial={{
                opacity: 0,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 1.2,
                delay: 9,
              }}
              className="mt-7 font-[family-name:'Cormorant_Garamond'] text-4xl font-semibold text-[#f0a6b8] sm:text-5xl"
            >
              I choose you.
            </motion.p>
          </motion.div>

          {/* =====================================================
              FOREVER MESSAGE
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
              duration: 1.3,
              delay: 10.5,
            }}
            className="mt-12 max-w-lg"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f4dce2] sm:text-3xl">
              For the next chapter.
              <br />
              And the chapter after that.
            </p>

            <p className="mt-6 font-[family-name:'Cormorant_Garamond'] text-3xl italic leading-relaxed text-[#d995a8] sm:text-4xl">
              And, if you'll have me...
            </p>

            <p className="mt-6 font-[family-name:'Cormorant_Garamond'] text-4xl font-semibold leading-tight text-[#fff4f1] sm:text-5xl">
              for all the chapters
              <br />
              after that.
            </p>
          </motion.div>

          {/* =====================================================
              QUESTION CARD
          ===================================================== */}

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
              delay: 12.8,
            }}
            className="relative mt-16 w-full max-w-xl rounded-3xl border border-[#d97891]/20 bg-[#351522]/20 px-7 py-10 backdrop-blur-md sm:px-12 sm:py-12"
          >
            {/* Glow */}

            <div className="pointer-events-none absolute left-1/2 top-0 h-32 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8f3655]/10 blur-3xl" />

            <Sparkles
              size={15}
              strokeWidth={1}
              className="mx-auto mb-6 text-[#d995a8]/60"
            />

            {/* ===================================================
                NORMAL QUESTION
            =================================================== */}

            {!needsMoment ? (
              <>
                <motion.div
                  initial={{
                    opacity: 1,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                >
                  <p className="font-[family-name:'Cormorant_Garamond'] text-3xl leading-relaxed text-[#f7e2e7] sm:text-4xl">
                    Will you write
                    <br />
                    the rest of our story
                    <br />
                    with me?
                  </p>

                  <p className="mt-6 text-xs tracking-wide text-[#a87886]">
                    No perfect answer.
                    <br />
                    Just something from your heart.
                  </p>

                  {/* Buttons */}

                  <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

                    {/* YES */}

                    <motion.button
                      type="button"
                      whileHover={{
                        scale: 1.04,
                      }}
                      whileTap={{
                        scale: 0.97,
                      }}
                      onClick={() => router.push("/chapters/forever")}
                      className="group flex min-w-[150px] items-center justify-center gap-2 rounded-full border border-[#d97891]/50 bg-[#6b213d]/30 px-6 py-3 text-sm text-[#fff4f1] backdrop-blur-md transition-all duration-500 hover:border-[#d97891]/80 hover:bg-[#6b213d]/50"
                    >
                      <span>Yes ❤️</span>

                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </motion.button>

                    {/* NEED A MOMENT */}

                    <motion.button
                      type="button"
                      whileHover={{
                        scale: 1.02,
                      }}
                      whileTap={{
                        scale: 0.97,
                      }}
                      onClick={() => setNeedsMoment(true)}
                      className="rounded-full border cursor-pointer border-[#d97891]/15 bg-transparent px-6 py-3 text-sm text-[#cda9b3] transition-all duration-500 hover:border-[#d97891]/35 hover:text-[#f4dce2]"
                    >
                      I need a moment
                    </motion.button>

                  </div>
                </motion.div>
              </>
            ) : (
              /* =================================================
                 NEED A MOMENT MESSAGE
              ================================================= */

              <motion.div
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.8,
                }}
              >
                <Heart
                  size={22}
                  strokeWidth={1}
                  className="mx-auto mb-7 fill-[#d97891]/10 text-[#d97891]"
                />

                <p className="font-[family-name:'Cormorant_Garamond'] text-3xl leading-relaxed text-[#f4dce2] sm:text-4xl">
                  Take all the time
                  <br />
                  you need. ❤️
                </p>

                <p className="mt-6 text-sm leading-8 text-[#cda9b3]">
                  Some things are too important
                  <br />
                  to answer quickly.
                </p>

                <p className="mt-6 font-[family-name:'Cormorant_Garamond'] text-xl italic leading-relaxed text-[#d995a8] sm:text-2xl">
                  I'm just happy you made it this far
                  <br />
                  through our little story.
                </p>

                {/* Continue */}

                <motion.button
                  type="button"
                  onClick={() => router.push("/chapters/forever")}
                  whileHover={{
                    scale: 1.03,
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                  className="group mt-8 flex items-center gap-3 rounded-full border border-[#d97891]/30 bg-[#4a1228]/20 px-7 py-3 text-sm text-[#fff4f1] backdrop-blur-md transition-all duration-500 hover:border-[#d97891]/60 hover:bg-[#4a1228]/40"
                >
                  <span>Continue reading</span>

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </motion.button>
              </motion.div>
            )}
          </motion.div>

          {/* =====================================================
              BOTTOM MESSAGE
          ===================================================== */}

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 14.5,
            }}
            className="mt-9 font-[family-name:'Cormorant_Garamond'] text-xl italic text-[#a87886]"
          >
            Still you. Always you.
          </motion.p>

        </div>
      </div>
    </main>
  );
}

/* =============================================================
   FLOATING PARTICLES
============================================================= */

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