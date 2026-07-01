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
    <section className="py-16 sm:py-24 bg-brand-yellow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-sans font-bold text-5xl sm:text-6xl md:text-7xl text-brand-red leading-[1.05]">
              Let&apos;s
              <br />
              Partner!
            </h3>
          </motion.div>

          <div>
            {partnerships.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="border-t border-brand-red/20 last:border-b"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === i ? null : i)
                  }
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <span className="text-xl sm:text-2xl font-medium text-brand-red group-hover:text-brand-deep-red transition-colors">
                    {p.title}
                  </span>
                  <span className="text-2xl text-brand-red/30 ml-4 transition-transform duration-300"
                    style={{ transform: openIndex === i ? "rotate(45deg)" : "none" }}
                  >
                    +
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
                      <p className="pb-6 text-brand-red/60 text-lg leading-relaxed">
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
