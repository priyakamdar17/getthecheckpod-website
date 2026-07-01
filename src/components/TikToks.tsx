"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const videoIds = [
  "7641640866028752159",
  "7532531893334543629",
  "7640910775904734494",
];

function TikTokVideo({ id, delay }: { id: string; delay: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Once mounted, reset src after a brief delay to force the player to reinitialize
  useEffect(() => {
    if (!visible || !iframeRef.current) return;
    const src = iframeRef.current.src;
    const timer = setTimeout(() => {
      if (iframeRef.current) {
        iframeRef.current.src = "";
        iframeRef.current.src = src;
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [visible]);

  const src = `https://www.tiktok.com/embed/v2/${id}?autoplay=1&loop=1`;

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="relative w-full overflow-hidden rounded-2xl shadow-lg bg-black"
      style={{ aspectRatio: "9/16", maxHeight: "560px" }}
    >
      {visible && (
        <iframe
          ref={iframeRef}
          src={src}
          className="absolute inset-0 w-full h-full border-0"
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          title="TikTok video"
        />
      )}
    </motion.div>
  );
}

export default function TikToks() {
  return (
    <section className="py-14 sm:py-20 bg-brand-yellow">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-sans font-bold text-3xl sm:text-4xl text-brand-red mb-8 sm:mb-12"
        >
          Watch Us
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {videoIds.map((id, i) => (
            <TikTokVideo key={id} id={id} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
