"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const partnerships = [
  {
    title: "TikTok Ad",
    description:
      "Reach our engaged audience through creative, authentic TikTok content that drives real results.",
  },
  {
    title: "Podcast Ad",
    description:
      "Sponsor episodes of our Top 50 Technology Podcast and connect with tech-savvy listeners.",
  },
  {
    title: "Product Mentions",
    description:
      "Get your product naturally mentioned within our episodes and across our social channels.",
  },
  {
    title: "Product Feedback",
    description:
      "Send us your product and get honest, detailed feedback shared with our community.",
  },
];

export default function Partnerships() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl md:text-5xl font-medium text-foreground"
          >
            Let&apos;s Partner!
          </motion.h3>

          <div>
            {partnerships.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="border-t border-foreground/20 last:border-b"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === i ? null : i)
                  }
                  className="w-full flex items-center justify-between py-5 text-left"
                >
                  <span className="text-lg sm:text-xl font-medium text-foreground">
                    {p.title}
                  </span>
                  <span className="text-2xl text-foreground/60 ml-4">
                    {openIndex === i ? "−" : "+"}
                  </span>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-foreground/70 leading-relaxed">
                        {p.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
