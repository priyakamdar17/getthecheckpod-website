"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="pt-4 sm:pt-8 pb-16 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-3 gap-2 sm:gap-4"
        >
          {[
            { src: "/images/hero-1.png", alt: "Anika, Maya, and Priya" },
            { src: "/images/hero-2.jpg", alt: "Recording a podcast episode" },
            { src: "/images/hero-3.jpg", alt: "At an event" },
          ].map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="relative aspect-[3/4] overflow-hidden rounded-2xl"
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

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 sm:mt-14 font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.15] max-w-2xl"
        >
          Three best friends talking about tech the way our group chat does.
        </motion.h2>
      </div>
    </section>
  );
}
