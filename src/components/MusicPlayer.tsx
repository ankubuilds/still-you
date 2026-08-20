"use client";

import { useEffect, useRef, useState } from "react";
import { Music, Pause, Play } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const audio = new Audio("/music/our-story.mp3");

    audio.loop = true;
    audio.volume = 0.35;

    audioRef.current = audio;

    const handleCanPlay = () => {
      setIsReady(true);
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("ended", handleEnded);
      audio.src = "";
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio || !isReady) return;

    try {
      if (audio.paused) {
        await audio.play();
        setIsPlaying(true);
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    } catch (error) {
      console.error("Unable to play music:", error);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={isPlaying ? "Pause music" : "Play music"}
      className="fixed bottom-5 right-5 z-[100] flex h-11 w-11 items-center justify-center rounded-full border border-[#d97891]/30 bg-[#351522]/60 text-[#f4dce2] shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[#d97891]/60 hover:bg-[#4a1228]/70"
    >
      {isPlaying ? (
        <Pause size={16} strokeWidth={1.5} />
      ) : (
        <Play size={16} strokeWidth={1.5} />
      )}

      {isPlaying && (
        <span className="absolute inset-0 animate-ping rounded-full border border-[#d97891]/20" />
      )}

      <Music
        size={10}
        strokeWidth={1}
        className="absolute -right-1 -top-1 text-[#d995a8]"
      />
    </button>
  );
}