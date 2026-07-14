"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { BRAND_VALUES } from "@/lib/constants";

export default function BrandStorySection() {
  return (
    <section id="brand" className="scroll-mt-20 bg-warm-white px-6 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              label="Brand Story"
              title="피부 본연의 아름다움을 회복시키는 화장품"
              subtitle="과장보다 본질을 연구합니다. LUMÉRA는 피부를 꾸미는 것이 아니라, 피부가 가장 자연스러운 상태를 유지하도록 돕습니다."
            />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/5] overflow-hidden"
          >
            <Image
              src="/assets/hero.jpeg"
              alt="LUMÉRA Barrier Serum with model"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-20 grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
        >
          <div className="relative aspect-[4/3] overflow-hidden lg:order-1">
            <Image
              src="/assets/product_studio.jpeg"
              alt="LUMÉRA Recovery Ampoule studio shot"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="lg:order-2">
            <p className="mb-8 text-xs tracking-[0.3em] text-olive uppercase">
              Our Values
            </p>
            <div className="grid gap-8 sm:grid-cols-2">
              {BRAND_VALUES.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <h3 className="font-serif text-xl text-black">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-olive">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
