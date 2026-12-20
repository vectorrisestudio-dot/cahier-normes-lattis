"use client";

import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Props = {
  index: string;
  label: string;
  title: string;
  intro?: string;
  tone?: "dark" | "light";
};

export default function SectionHeading({ index, label, title, intro, tone = "dark" }: Props) {
  const isDark = tone === "dark";
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: EASE }}
      className="mb-14 grid gap-6 border-t pt-6 md:mb-20 md:grid-cols-12 md:gap-10"
      style={{ borderColor: isDark ? "#2A3242" : "#CBD1DA" }}
    >
      <p className="eyebrow md:col-span-3">
        {index} — {label}
      </p>
      <div className="md:col-span-9">
        <h2
          className={`max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl ${
            isDark ? "text-beton" : "text-ardoise-900"
          }`}
        >
          {title}
        </h2>
        {intro && (
          <p
            className={`mt-6 max-w-xl text-lg font-light leading-relaxed ${
              isDark ? "text-tech" : "text-ardoise-800/80"
            }`}
          >
            {intro}
          </p>
        )}
      </div>
    </motion.div>
  );
}
