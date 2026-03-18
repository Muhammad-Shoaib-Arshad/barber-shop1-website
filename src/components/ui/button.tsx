"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-bebas tracking-widest uppercase transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-wolf-gold disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    primary: "bg-wolf-gold text-wolf-black hover:bg-white",
    secondary: "bg-wolf-cream text-wolf-black hover:bg-white",
    outline: "border-2 border-wolf-gold text-wolf-gold hover:bg-wolf-gold hover:text-wolf-black",
    ghost: "text-wolf-cream hover:text-wolf-gold",
  };

  const sizes = {
    sm: "h-10 px-5 text-lg",
    md: "h-14 px-8 text-xl",
    lg: "h-16 px-10 text-2xl",
  };

  // Convert generic props string types to acceptable Motion types by intersecting with HTMLMotionProps
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}
