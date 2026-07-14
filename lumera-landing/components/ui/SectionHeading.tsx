"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = {
  label?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  align?: "left" | "center";
};

export default function SectionHeading({
  label,
  title,
  subtitle,
  light = false,
  align = "left",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={align === "center" ? "text-center" : "text-left"}
    >
      {label && (
        <p
          className={`mb-3 text-xs tracking-[0.3em] uppercase ${
            light ? "text-gold" : "text-olive"
          }`}
        >
          {label}
        </p>
      )}
      <h2
        className={`font-serif text-4xl leading-tight md:text-5xl lg:text-6xl ${
          light ? "text-warm-white" : "text-black"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-xl text-base leading-relaxed md:text-lg ${
            light ? "text-warm-white/80" : "text-olive"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
