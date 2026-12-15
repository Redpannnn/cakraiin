"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useInvitation } from "@/lib/invitation-store";

const BG_IMAGE =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/CAKRA-IIN/BG.jpg";
const BG_IMAGE_FALLBACK =
  "https://raw.githubusercontent.com/Redpannnn/aset-memoraa/main/CAKRA-IIN/BG.jpg";

const COUPLE_IMAGE =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/CAKRA-IIN/COUPLE.png";
const COUPLE_IMAGE_FALLBACK =
  "https://raw.githubusercontent.com/Redpannnn/aset-memoraa/main/CAKRA-IIN/COUPLE.png";

// Staggered entrance animation for the content cluster.
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Slide3() {
  const goTo = useInvitation((s) => s.goTo);
  const [bgSrc, setBgSrc] = useState(BG_IMAGE);
  const [coupleSrc, setCoupleSrc] = useState(COUPLE_IMAGE);

  return (
    <main className="relative flex min-h-[100dvh] w-full flex-col items-center overflow-hidden bg-stone-100">
      {/* Background image — FIXED so it stays put while scrolling */}
      <motion.img
        src={bgSrc}
        onError={() => {
          if (bgSrc !== BG_IMAGE_FALLBACK) {
            setBgSrc(BG_IMAGE_FALLBACK);
          }
        }}
        alt="Latar slide mempelai"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full object-cover"
        style={{ position: "fixed", inset: 0, zIndex: 0 }}
        loading="eager"
        // @ts-expect-error -- fetchPriority is valid in React 19 but not in older types
        fetchPriority="high"
      />

      {/* Subtle top darkening so the back button stays readable */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-32 bg-gradient-to-b from-black/15 to-transparent"
      />

      {/* Back button — top-left */}
      <button
        type="button"
        onClick={() => goTo("cover")}
        aria-label="Kembali ke cover"
        className="group absolute left-4 top-6 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#544c39]/40 bg-white/60 text-[#544c39] backdrop-blur-sm transition-colors hover:border-[#544c39] hover:bg-white hover:text-[#3a3424] sm:left-8 sm:top-8"
      >
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
      </button>

      {/* Content — hanya gambar COUPLE.png */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 my-10 mx-4 flex w-full max-w-[26rem] flex-col items-center justify-center px-4"
      >
        <motion.img
          variants={item}
          src={coupleSrc}
          onError={() => {
            if (coupleSrc !== COUPLE_IMAGE_FALLBACK) {
              setCoupleSrc(COUPLE_IMAGE_FALLBACK);
            }
          }}
          alt="Data mempelai"
          className="h-auto w-full object-contain"
          loading="eager"
        />
      </motion.div>
    </main>
  );
}
