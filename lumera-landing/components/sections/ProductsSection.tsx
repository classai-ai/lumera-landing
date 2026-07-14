"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { PRODUCTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function ProductsSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleProduct = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="products"
      className="scroll-mt-20 relative overflow-hidden px-6 py-20 md:px-8 md:py-28"
    >
      <div className="absolute inset-0 opacity-[0.04]" aria-hidden="true">
        <Image
          src="/assets/texture.jpeg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="Products"
          title="대표 제품"
          subtitle="피부 본연의 건강을 위한 LUMÉRA의 핵심 라인업"
          align="center"
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {PRODUCTS.map((product, index) => {
            const isOpen = openId === product.id;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col bg-warm-white"
              >
                <div className="relative aspect-square overflow-hidden bg-warm-white">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="flex flex-1 flex-col border border-black/5 p-6">
                  <h3 className="font-serif text-2xl text-black">{product.name}</h3>
                  <p className="mt-1 text-xs tracking-wider text-gold uppercase">
                    {product.nameKo}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-olive">
                    {product.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => toggleProduct(product.id)}
                    className="mt-4 flex items-center gap-2 text-xs tracking-[0.2em] text-black uppercase transition-colors hover:text-gold"
                    aria-expanded={isOpen}
                  >
                    View Detail
                    <span
                      className={cn(
                        "inline-block transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                    >
                      ↓
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-4 border-t border-black/5 pt-4 text-sm text-olive">
                          <div>
                            <p className="mb-1 text-xs tracking-wider text-black uppercase">
                              주요 성분
                            </p>
                            <p>{product.ingredients.join(" · ")}</p>
                          </div>
                          <div>
                            <p className="mb-1 text-xs tracking-wider text-black uppercase">
                              특징
                            </p>
                            <ul className="space-y-1">
                              {product.features.map((feature) => (
                                <li key={feature}>· {feature}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="mb-1 text-xs tracking-wider text-black uppercase">
                              사용법
                            </p>
                            <p>{product.usage}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
