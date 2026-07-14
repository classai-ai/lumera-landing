"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import BackgroundVideo from "@/components/ui/BackgroundVideo";
import SectionHeading from "@/components/ui/SectionHeading";
import { INGREDIENTS } from "@/lib/constants";

export default function TechnologySection() {
  return (
    <section
      id="technology"
      className="scroll-mt-20 relative overflow-hidden px-6 py-20 md:px-8 md:py-28"
    >
      <BackgroundVideo
        src="/assets/merged.mp4"
        fallbackImage="/assets/waterparticle.jpeg"
        fallbackAlt="LUMÉRA technology background"
        overlayClassName="bg-black/60"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          label="Technology"
          title="검증된 핵심 성분"
          subtitle="수많은 원료보다, 피부에 필요한 정확한 성분을 연구합니다."
          light
          align="center"
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {INGREDIENTS.map((ingredient, index) => (
            <motion.div
              key={ingredient.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="overflow-hidden border border-warm-white/10 bg-black/30 backdrop-blur-sm"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={ingredient.image}
                  alt={ingredient.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <p className="text-xs tracking-[0.2em] text-gold uppercase">
                  {ingredient.nameKo}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-warm-white">
                  {ingredient.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-warm-white/70">
                  {ingredient.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
