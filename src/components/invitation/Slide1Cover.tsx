"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { useInvitation } from "@/lib/invitation-store";

const BG_IMAGE =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/CAKRA-IIN/OPENING.jpg";
const BG_IMAGE_FALLBACK =
  "https://raw.githubusercontent.com/Redpannnn/aset-memoraa/main/CAKRA-IIN/OPENING.jpg";

// Staggered entrance animation
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Slide1Cover() {
  const openInvitation = useInvitation((s) => s.openInvitation);
  const [bgSrc, setBgSrc] = useState(BG_IMAGE);

  // Guest name — di-resolve dari URL ?to=<code|name>.
  //   • ?to=budi      → lookup ke DB /api/guests/lookup → "Budi Santoso" (jika terdaftar)
  //   • ?to=Budi+Sapo → tidak terdaftar → tampil "Budi Sapo" literal
  //   • (tanpa ?to=)  → fallback "Tamu Undangan"
  const [guestName, setGuestName] = useState("Tamu Undangan");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("to");
    if (!raw) return;
    const decoded = decodeURIComponent(raw.replace(/\+/g, " ")).trim();
    if (!decoded) return;

    fetch(`/api/guests/lookup?code=${encodeURIComponent(decoded)}`)
      .then((r) => r.json())
      .then((data) => {
        setGuestName(data?.name ?? decoded);
      })
      .catch(() => {
        setGuestName(decoded);
      });
  }, []);

  return (
    <main className="relative flex h-[100dvh] w-full flex-col items-center overflow-hidden bg-stone-100">
      {/* Background image */}
      <motion.img
        src={bgSrc}
        onError={() => {
          if (bgSrc !== BG_IMAGE_FALLBACK) {
            setBgSrc(BG_IMAGE_FALLBACK);
          }
        }}
        alt="Latar undangan pernikahan"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        // @ts-expect-error -- fetchPriority is valid in React 19 but not in older types
        fetchPriority="high"
      />

      {/* Content — naikkan pb-24 (misal pb-28 / pb-32) untuk menggeser nama tamu & tombol ke atas */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex h-full w-full flex-col items-center justify-end px-6 pb-24"
      >
        {/* Nama tamu saja */}
        <motion.p
          variants={item}
          className="font-serif-display mb-3 text-center text-[0.95rem] font-medium italic text-[#3a3424] sm:text-[1.05rem]"
        >
          {guestName}
        </motion.p>

        {/* Button — ganti kode hex warna tombol sesuai kebutuhan */}
        <motion.div variants={item} className="w-full">
          <motion.button
            type="button"
            onClick={openInvitation}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group mx-auto flex h-[1.8rem] w-full max-w-[9.6rem] items-center justify-center gap-1.5 rounded-full border border-[#c26c62]/40 bg-[#c26c62] px-3.5 text-[0.43rem] uppercase tracking-[0.28em] text-white backdrop-blur-sm transition-colors hover:border-[#c26c62] hover:bg-[#c26c62]/90 hover:text-white sm:text-[0.47rem]"
          >
            <Mail className="size-2.5 transition-transform group-hover:-rotate-6" />
            <span>Buka Undangan</span>
          </motion.button>
        </motion.div>
      </motion.div>
    </main>
  );
}
