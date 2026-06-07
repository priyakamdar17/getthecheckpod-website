"use client";

import { motion } from "framer-motion";

const partners = [
  "OpenAI",
  "Cognition Lab",
  "Gap",
  "Banana Republic",
];

export default function Partners() {
  return (
    <section className="bg-brand-yellow/40 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-tight text-foreground"
        >
          Our Partners
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center"
        >
          {partners.map((partner, i) => (
            <motion.div
              key={partner}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl px-8 py-6 shadow-sm w-full flex items-center justify-center"
            >
              <span className="font-heading text-lg font-semibold uppercase tracking-wide text-foreground/70">
                {partner}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
