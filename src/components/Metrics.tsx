"use client";

import { motion } from "framer-motion";

const metrics = [
  { value: "10M+", description: "Views on Social Media" },
  { value: "25K", description: "Followers" },
  { value: "Top 50", description: "Technology Podcast\non Spotify" },
  { value: "7.5%", description: "Engagement Rate" },
];

export default function Metrics() {
  return (
    <section className="bg-brand-yellow py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl sm:text-3xl font-medium text-foreground"
        >
          Metrics
        </motion.h3>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {metrics.map((m, i) => (
            <motion.div
              key={m.value}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="text-3xl sm:text-4xl font-bold text-foreground">
                {m.value}
              </div>
              <div className="mt-2 text-sm text-foreground/70 whitespace-pre-line">
                {m.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
