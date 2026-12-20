"use client";

import { MotionConfig } from "framer-motion";

/** `reducedMotion="user"` : respecte prefers-reduced-motion pour toutes les animations du site. */
export default function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
