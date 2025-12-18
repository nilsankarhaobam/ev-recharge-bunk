"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const ThunderBackground = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 900); // play once
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <>
      {/* DARK STORM ATMOSPHERIC GLOW */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.25, 0] }}
        transition={{ duration: 0.8 }}
        className="fixed inset-0
          bg-linear-to-br from-[#0a0a0f] via-[#1a1206] to-[#0a0a0f]
          z-30 pointer-events-none"
      />

      {/* YELLOW / REDDISH LIGHTNING STRIKE */}
      <motion.svg
        viewBox="0 0 100 300"
        className="fixed top-0 left-1/2 -translate-x-1/2
          h-screen w-[120px] z-40 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.7, 0] }}
        transition={{ duration: 0.9 }}
      >
        <motion.path
          d="M50 0 L40 85 L62 105 L28 205 L60 190 L46 300"
          fill="none"
          stroke="url(#lightningGradient)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.25 }}
          style={{
            filter: "drop-shadow(0 0 18px #facc15)",
          }}
        />

        {/* Gradient for lightning */}
        <defs>
          <linearGradient id="lightningGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff7ae" />
            <stop offset="40%" stopColor="#fde047" />
            <stop offset="70%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
        </defs>
      </motion.svg>
    </>
  );
};

export default ThunderBackground;
