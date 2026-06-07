"use client";

import { motion } from "framer-motion";

const partnerships = [
  {
    title: "TikTok Advertisements",
    description:
      "Reach our engaged audience through creative, authentic TikTok content that drives real results.",
    icon: "📱",
  },
  {
    title: "Podcast Sponsorships",
    description:
      "Sponsor episodes of our Top 50 Technology Podcast and connect with tech-savvy listeners.",
    icon: "🎙️",
  },
  {
    title: "Product Mentions",
    description:
      "Get your product naturally mentioned within our episodes and across our social channels.",
    icon: "💬",
  },
  {
    title: "Product Testing",
    description:
      "Send us your product and get honest, detailed feedback shared with our community.",
    icon: "🧪",
  },
];

export default function Partnerships() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-tight text-foreground text-center"
        >
          Partner With Us
        </motion.h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {partnerships.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4, boxShadow: "0 8px 30px rgba(178, 34, 34, 0.15)" }}
              className="rounded-xl border border-border p-6 sm:p-8 bg-white transition-colors"
            >
              <div className="text-3xl mb-4">{p.icon}</div>
              <h3 className="font-heading text-xl font-semibold uppercase tracking-wide text-foreground">
                {p.title}
              </h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                {p.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
