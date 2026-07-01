"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const photos = [
  {
    src: "/images/photo-about.png",
    alt: "Priya and Maya",
    objectPosition: "right 55%",
    scale: "scale-100",
  },
  {
    src: "/images/photo-studio.jpeg",
    alt: "Anika, Maya, and Priya in the studio",
    objectPosition: "center 35%",
    scale: "scale-125",
  },
  {
    src: "/images/photo-event.jpg",
    alt: "At a Get the Check event",
    objectPosition: "center center",
    scale: "scale-125",
  },
];

export default function AboutPhotos() {
  return (
    <section className="bg-white pt-4 sm:pt-6 pb-4 sm:pb-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-3 gap-2 sm:gap-4 px-2 sm:px-4"
      >
        {photos.map((img, i) => (
          <motion.div
            key={img.src}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="relative w-full overflow-hidden rounded-xl"
            style={{ aspectRatio: "4/3" }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className={`object-cover ${img.scale} transition-transform`}
              style={{ objectPosition: img.objectPosition }}
              priority
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
