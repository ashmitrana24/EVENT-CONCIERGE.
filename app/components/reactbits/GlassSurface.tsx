"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassSurfaceProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
}

export default function GlassSurface({ children, className, ...props }: GlassSurfaceProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "glass-card rounded-[2rem] p-6 text-white transition-all duration-500",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
