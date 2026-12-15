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
  const hours = Math.floor((diff % 86_400_000) / 3_600_00
