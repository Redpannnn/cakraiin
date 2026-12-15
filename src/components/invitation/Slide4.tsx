"use client";

import { useState } from "react";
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

export default function Slide4() {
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
