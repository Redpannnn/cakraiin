"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const BG_IMAGE =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/CAKRA-IIN/BG.jpg";
const BG_IMAGE_FALLBACK =
  "https://raw.githubusercontent.com/Redpannnn/aset-memoraa/main/CAKRA-IIN/BG.jpg";

const EVENT_IMAGE =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/CAKRA-IIN/EVENT.png";
const EVENT_IMAGE_FALLBACK =
  "https://raw.githubusercontent.com/Redpannnn/aset-memoraa/main/CAKRA-IIN/EVENT.png";

// Target akad: Senin, 30 November 2026, 09:00 WIB (UTC+7).
// 09:00 WIB = 02:00 UTC -> 2026-11-30T02:00:00Z.
const AKAD_TARGET = new Date("2026-11-30T02:00:00Z").getTime();

// Ganti link maps di bawah ini sesuai kebutuhan nanti
const MAP_URL = "#";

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

/** Live countdown to AKAD_TARGET. Returns days/hours/minutes/seconds left. */
function useCountdown(target: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1_000);
  return { days, hours, minutes, seconds };
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  const padded = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f4f4ec] font-latin text-[1.4rem] font-medium text-[#3a3424] shadow-[0_8px_20px_-8px_rgba(60,45,25,0.4)] sm:h-16 sm:w-16 sm:text-[1.7rem]">
        {padded}
      </div>
      <span className="font-latin mt-2 text-[0.55rem] font-medium uppercase tracking-[0.2em] text-white sm:text-[0.6rem]">
        {label}
      </span>
    </div>
  );
}

export default function Slide4() {
  const { days, hours, minutes, seconds } = useCountdown(AKAD_TARGET);
  const [bgSrc, setBgSrc] = useState(BG_IMAGE);
  const [eventSrc, setEventSrc] = useState(EVENT_IMAGE);

  return (
    <main className="relative flex min-h-[100dvh] w-full flex-col items-center overflow-hidden bg-stone-100">
      {/* Background image — fixed (parallax) like slide 3 */}
      <motion.img
        src={bgSrc}
        onError={() => {
          if (bgSrc !== BG_IMAGE_FALLBACK) {
            setBgSrc(BG_IMAGE_FALLBACK);
          }
        }}
        alt="Latar slide acara"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full object-cover"
        style={{ position: "fixed", inset: 0, zIndex: 0 }}
        loading="eager"
      />

      {/* Overlay warna #ca917c (80% opacity, no blur) — di slide 4 aja */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-[#ca917c]/80"
      />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex w-full max-w-[32rem] flex-col items-center justify-center px-3 py-20"
      >
        {/* Detail acara (EVENT.png) — diperbesar ~25% */}
        <motion.img
          variants={item}
          src={eventSrc}
          onError={() => {
            if (eventSrc !== EVENT_IMAGE_FALLBACK) {
              setEventSrc(EVENT_IMAGE_FALLBACK);
            }
          }}
          alt="Detail acara pernikahan"
          className="h-auto w-[125%] max-w-none object-contain"
          loading="eager"
        />

        {/* Tombol Lihat Lokasi */}
        <motion.div variants={item} className="mt-6 flex justify-center">
          <a
            href={MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/60 bg-white/80 px-5 text-[0.62rem] font-medium uppercase tracking-[0.24em] text-[#3a3424] backdrop-blur-sm transition-colors hover:border-white hover:bg-white sm:text-[0.68rem]"
          >
            <MapPin className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
            Lihat Lokasi
          </a>
        </motion.div>

        {/* Countdown */}
        <motion.div
          variants={item}
          className="mt-14 flex w-full flex-col items-center"
        >
          <p className="font-latin text-[0.72rem] font-medium uppercase tracking-[0.32em] text-white sm:text-[0.78rem]">
            Menuju hari bahagia
          </p>

          <div className="mt-6 flex items-start gap-3 sm:gap-4">
            <CountdownUnit value={days} label="Hari" />
            <span className="font-latin mt-5 text-[1.4rem] text-white sm:text-[1.7rem]">
              :
            </span>
            <CountdownUnit value={hours} label="Jam" />
            <span className="font-latin mt-5 text-[1.4rem] text-white sm:text-[1.7rem]">
              :
            </span>
            <CountdownUnit value={minutes} label="Menit" />
            <span className="font-latin mt-5 text-[1.4rem] text-white sm:text-[1.7rem]">
              :
            </span>
            <CountdownUnit value={seconds} label="Detik" />
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
