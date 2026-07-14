"use client";

import { motion } from "framer-motion";
import BackgroundVideo from "@/components/ui/BackgroundVideo";
import Button from "@/components/ui/Button";
import { BRAND } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center md:min-h-[100vh]"
    >
      <BackgroundVideo
        src="/assets/hydracream_rotating.mp4"
        fallbackImage="/assets/hero.jpeg"
        fallbackAlt="LUMÉRA Hero"
        overlayClassName="bg-gradient-to-b from-black/40 via-black/25 to-black/50"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-32 text-center md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-4 text-xs tracking-[0.4em] text-gold uppercase"
        >
          Premium Derma Cosmetic
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="font-serif text-5xl leading-tight text-warm-white md:text-7xl lg:text-8xl"
        >
          {BRAND.slogan}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-warm-white/80 md:text-lg"
        >
          피부 본연의 아름다움을 회복시키는 프리미엄 더마 코스메틱.
          <br className="hidden md:block" />
          {BRAND.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href="#products" variant="primary">
            View Products
          </Button>
          <Button href="#contact" variant="outline">
            Contact
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
