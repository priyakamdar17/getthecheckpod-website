"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutPhotos() {
  return (
    <section className="bg-brand-red pt-6 sm:pt-10 pb-10 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-3 gap-3 sm:gap-5"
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
              transition={{ duration: 0.6, delay: i * 0.1 }}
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
      </div>
    </section>
  );
}
