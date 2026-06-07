"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="pt-8 sm:pt-16 pb-16 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground leading-[1.1] max-w-3xl"
        >
          Three best friends talking about tech the way our group chat does.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 sm:mt-16 grid grid-cols-3 gap-3 sm:gap-5"
        >
          {[
            { src: "/images/hero-1.png", alt: "Anika, Maya, and Priya" },
            { src: "/images/hero-2.jpg", alt: "Recording a podcast episode" },
            { src: "/images/hero-3.jpg", alt: "At an event" },
          ].map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              className="relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
