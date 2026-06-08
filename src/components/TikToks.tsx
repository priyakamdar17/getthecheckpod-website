"use client";

import { motion } from "framer-motion";

const videoIds = [
  "7641640866028752159",
  "7532531893334543629",
  "7640910775904734494",
];

export default function TikToks() {
  return (
    <section className="py-14 sm:py-20 bg-brand-red">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6"
        >
          {videoIds.map((id, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative w-full overflow-hidden rounded-2xl shadow-lg"
              style={{ aspectRatio: "9/16", maxHeight: "560px" }}
            >
              <iframe
                src={`https://www.tiktok.com/embed/v2/${id}?autoplay=1`}
                className="absolute inset-0 w-full h-full border-0"
                allow="autoplay; encrypted-media"
                allowFullScreen
                title="TikTok video"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
