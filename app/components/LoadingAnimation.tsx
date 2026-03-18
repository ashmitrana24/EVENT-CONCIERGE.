"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS = [
  "Consulting AI concierge...",
  "Searching prime locations...",
  "Analyzing venue availability...",
  "Checking budget alignment...",
  "Crafting your proposal...",
];

export default function LoadingAnimation() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((s) => (s + 1) % STEPS.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="relative">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-32 h-32 bg-blue-500/20 rounded-full absolute -top-4 -left-4 blur-2xl"
        />
        <div className="relative w-24 h-24 border-4 border-zinc-100 dark:border-zinc-800 rounded-full flex items-center justify-center overflow-hidden">
          <motion.div
            animate={{
              y: ["100%", "0%", "-100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 bg-blue-500/10"
          />
          <div className="z-10 bg-white dark:bg-zinc-900 w-16 h-16 rounded-full flex items-center justify-center shadow-inner">
            <span className="text-2xl font-bold bg-gradient-to-br from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AI
            </span>
          </div>
        </div>
      </div>
      
      <div className="mt-8 h-8 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-lg font-medium text-zinc-600 dark:text-zinc-400"
          >
            {STEPS[step]}
          </motion.p>
        </AnimatePresence>
      </div>
      
      <div className="mt-4 flex gap-1">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
              i === step ? "bg-blue-600" : "bg-zinc-200 dark:bg-zinc-800"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
