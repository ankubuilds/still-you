"use client";

import { motion } from "framer-motion";
import { Heart, Home, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

const memories = [
  "6th Class",
  "Five years together",
  "Different schools",
  "College",
  "18 August 2016",
  "25 August 2016 ❤️",
  "3 beautiful years",
  "21 June 2024",
  "237 KM",
  "25 August 2026",
];

export default function Chapter10() {
  const router = useRouter();

  return (
    <main className="relative min-h-[100svh] w-full overflow-hidden text-[#f9e8ec]">
      <div className="relative z-10 flex min-h-[100svh] w-full items-center justify-center px-5 py-16 sm:px-6">
        <div className="flex w-full max-w-3xl flex-col items-center text-center">

          {/* Chapter */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-[10px] uppercase tracking-[0.45em] text-[#d995a8]/80 sm:text-xs"
          >
            Chapter Ten
          </motion.p>

          {/* Date */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.1,
              delay: 0.4,
            }}
            className="mt-6 font-[family-name:'Cormorant_Garamond'] text-3xl text-[#d97891] sm:text-4xl"
          >
            25 August 2026
          </motion.p>

          {/* Title */}

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.4,
              delay: 0.9,
            }}
            className="mt-5 font-[family-name:'Cormorant_Garamond'] text-6xl font-medium leading-none text-[#fff4f1] sm:text-8xl"
          >
            10 Years
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.2,
              delay: 1.8,
            }}
            className="mt-3 font-[family-name:'Cormorant_Garamond'] text-3xl italic text-[#f0a6b8] sm:text-4xl"
          >
            of us.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              duration: 1,
              delay: 2.3,
            }}
            className="my-8 h-px w-16 bg-[#d97891]/60"
          />

          {/* Opening text */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 2.7,
            }}
            className="max-w-md"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f4dce2] sm:text-3xl">
              Ten years ago,
              <br />
              something beautiful began.
            </p>

            <p className="mt-6 text-sm leading-8 text-[#cda9b3] sm:text-base">
              We were young.
              <br />
              We didn't know where life would take us.
              <br />
              We only knew that somehow...
              <br />
              we had found each other.
            </p>
          </motion.div>

          {/* =====================================================
              OUR JOURNEY
          ===================================================== */}

          <section className="mt-12 w-full">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 1,
                delay: 4,
              }}
              className="mb-7 text-[9px] uppercase tracking-[0.4em] text-[#b98a98]"
            >
              Everything that brought us here
            </motion.p>

            <div className="relative mx-auto max-w-sm">
              {/* Timeline */}

              <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#d97891]/15" />

              {memories.map((memory, index) => (
                <TimelineItem
                  key={memory}
                  text={memory}
                  index={index}
                />
              ))}
            </div>
          </section>

          {/* =====================================================
              TEN YEARS BEHIND US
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
              delay: 8,
            }}
            className="mt-14"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-3xl italic text-[#d995a8] sm:text-4xl">
              Ten years behind us.
            </p>

            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                delay: 9,
              }}
              className="mx-auto mt-5 flex items-center justify-center"
            >
              <Heart
                size={22}
                strokeWidth={1}
                className="fill-[#d97891]/15 text-[#e889a0]"
              />
            </motion.div>
          </motion.div>

          {/* =====================================================
              FUTURE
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
              delay: 9.7,
            }}
            className="mt-8 max-w-md"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-3xl leading-relaxed text-[#fff4f1] sm:text-4xl">
              And hopefully...
              <br />
              a lifetime ahead of us.
            </p>
          </motion.div>

          {/* =====================================================
              FUTURE ILLUSTRATION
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
              delay: 10.8,
            }}
            className="relative mt-10 h-72 w-full max-w-xl sm:h-80"
          >
            <FutureScene />
          </motion.div>

          {/* Future text */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.3,
              delay: 12.5,
            }}
            className="max-w-md"
          >
            <p className="text-sm leading-8 text-[#cda9b3] sm:text-base">
              I don't know exactly what the next chapters
              <br className="hidden sm:block" />
              will look like.
            </p>

            <p className="mt-6 font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f4dce2] sm:text-3xl">
              But I know what I hope for.
            </p>
          </motion.div>

          {/* =====================================================
              FUTURE WISHES
          ===================================================== */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.3,
              delay: 13.5,
            }}
            className="mt-9 space-y-2 font-[family-name:'Cormorant_Garamond'] text-2xl text-[#d995a8] sm:text-3xl"
          >
            <p>More mornings.</p>
            <p>More stupid conversations.</p>
            <p>More memories.</p>
            <p>More years.</p>
          </motion.div>

          {/* =====================================================
              ONE HOME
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
              delay: 15,
            }}
            className="mt-12 max-w-lg"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-2xl leading-relaxed text-[#f7e2e7] sm:text-3xl">
              And maybe someday...
            </p>

            <p className="mt-5 font-[family-name:'Cormorant_Garamond'] text-3xl leading-relaxed text-[#f0a6b8] sm:text-4xl">
              one home.
              <br />
              one family.
              <br />
              one lifetime together.
            </p>
          </motion.div>

          {/* =====================================================
              FINAL CHAPTER LINE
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
              delay: 16.5,
            }}
            className="mt-12 max-w-xl"
          >
            <p className="font-[family-name:'Cormorant_Garamond'] text-3xl italic leading-relaxed text-[#fff4f1] sm:text-4xl">
              If these first ten years
              <br />
              were only our beginning...
            </p>

            <p className="mt-6 font-[family-name:'Cormorant_Garamond'] text-4xl font-semibold leading-tight text-[#f0a6b8] sm:text-5xl">
              I'd love for forever
              <br />
              to be our next chapter.
            </p>
          </motion.div>

          {/* Continue */}

          <motion.button
            type="button"
            onClick={() => router.push("/chapters/chapter-11")}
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
              delay: 18,
            }}
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="group mt-12 flex items-center cursor-pointer gap-3 rounded-full border border-[#d97891]/40 bg-[#4a1228]/25 px-7 py-3 text-sm font-light tracking-wide text-[#fff4f1] backdrop-blur-md transition-all duration-500 hover:border-[#d97891]/70 hover:bg-[#4a1228]/45"
          >
            <span>Open the next chapter</span>

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </motion.button>

          {/* Small footer */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1,
              delay: 19,
            }}
            className="mt-8 flex items-center gap-2 text-[#a87886]"
          >
            <Sparkles size={12} strokeWidth={1} />

            <span className="text-[10px] tracking-[0.25em]">
              STILL YOU
            </span>

            <Sparkles size={12} strokeWidth={1} />
          </motion.div>
        </div>
      </div>
    </main>
  );
}

/* =========================================================
   TIMELINE ITEM
========================================================= */

function TimelineItem({
  text,
  index,
}: {
  text: string;
  index: number;
}) {
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: isLeft ? -20 : 20,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 0.8,
        delay: 4.5 + index * 0.35,
      }}
      className="relative grid grid-cols-2 min-h-[54px]"
    >
      <div
        className={`flex items-center ${
          isLeft
            ? "justify-end pr-8 text-right"
            : "col-start-2 justify-start pl-8 text-left"
        }`}
      >
        <p
          className={`font-[family-name:'Cormorant_Garamond'] text-base ${
            index === 5 || index === 9
              ? "text-[#f0a6b8]"
              : "text-[#cda9b3]"
          } sm:text-lg`}
        >
          {text}
        </p>
      </div>

      {/* Center dot */}

      <motion.div
        initial={{
          scale: 0,
        }}
        animate={{
          scale: 1,
        }}
        transition={{
          duration: 0.5,
          delay: 4.7 + index * 0.35,
        }}
        className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d97891]/50 bg-[#321723]"
      />
    </motion.div>
  );
}

/* =========================================================
   FUTURE SCENE
========================================================= */

function FutureScene() {
  return (
    <div className="absolute inset-0">
      {/* Glow */}

      <div className="absolute left-1/2 top-1/2 h-60 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8f3655]/10 blur-3xl" />

      {/* Stars */}

      {[
        ["18%", "18%"],
        ["27%", "30%"],
        ["74%", "15%"],
        ["84%", "28%"],
        ["12%", "57%"],
        ["88%", "61%"],
      ].map(([left, top], index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{ left, top }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [0.8, 1.15, 0.8],
          }}
          transition={{
            duration: 2.5 + index * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Sparkles
            size={index % 2 === 0 ? 12 : 8}
            strokeWidth={1}
            className="text-[#d97891]/60"
          />
        </motion.div>
      ))}

      {/* One road / path */}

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
        className="absolute bottom-10 left-1/2 h-px w-[75%] -translate-x-1/2 origin-center bg-[#d97891]/20"
      />

      {/* Left person */}

      <motion.div
        initial={{ x: -35, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          duration: 1.5,
          delay: 1.2,
        }}
        className="absolute bottom-10 left-[20%]"
      >
        <FuturePerson variant="boy" />
      </motion.div>

      {/* Right person */}

      <motion.div
        initial={{ x: 35, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          duration: 1.5,
          delay: 1.2,
        }}
        className="absolute bottom-10 right-[20%]"
      >
        <FuturePerson variant="girl" />
      </motion.div>

      {/* Home */}

      <motion.div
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
          duration: 1.8,
          delay: 2.2,
        }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2"
      >
        <div className="relative">
          {/* Warm glow */}

          <motion.div
            animate={{
              opacity: [0.15, 0.35, 0.15],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -inset-8 rounded-full bg-[#e6a46e]/15 blur-2xl"
          />

          <div className="relative flex h-24 w-28 items-end justify-center sm:h-28 sm:w-32">
            <Home
              size={82}
              strokeWidth={0.7}
              className="text-[#c98575]/70"
            />

            {/* Window light */}

            <motion.div
              animate={{
                opacity: [0.35, 0.7, 0.35],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute bottom-[23px] left-1/2 h-5 w-5 -translate-x-1/2 rounded-sm bg-[#e6a46e]/40 blur-[1px]"
            />
          </div>
        </div>
      </motion.div>

      {/* Connecting heart */}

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
          delay: 3.7,
        }}
        className="absolute left-1/2 top-[38%] -translate-x-1/2"
      >
        <motion.div
          animate={{
            y: [-4, -10, -4],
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
            className="fill-[#d97891]/15 text-[#e889a0]"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* =========================================================
   FUTURE PERSON
========================================================= */

function FuturePerson({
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