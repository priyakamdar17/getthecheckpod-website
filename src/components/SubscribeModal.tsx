"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SubscribeModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("subscribe-dismissed");
    if (!dismissed) {
      const timer = setTimeout(() => setOpen(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  function handleClose() {
    setOpen(false);
    sessionStorage.setItem("subscribe-dismissed", "1");
  }

  function handleSubscribe() {
    window.open("https://getthecheckpod.substack.com/subscribe", "_blank");
    handleClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4 pointer-events-none"
          >
            <div className="bg-foreground text-white rounded-3xl p-8 sm:p-10 max-w-md w-full pointer-events-auto shadow-2xl">
              <div className="text-center">
                <p className="font-heading text-sm font-bold uppercase tracking-[0.25em] text-brand-red">
                  GET THE CHECK
                </p>

                <h2 className="mt-4 font-serif text-2xl sm:text-3xl text-white leading-tight">
                  Subscribe to our newsletter
                </h2>

                <p className="mt-3 text-white/50 text-sm leading-relaxed">
                  Get the latest in tech every week, plus exclusive interviews
                  and subscriber-only content.
                </p>

                <div className="mt-6 flex gap-2">
                  <input
                    type="email"
                    placeholder="name@email.com"
                    className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-red transition-colors"
                  />
                  <button
                    onClick={handleSubscribe}
                    className="bg-brand-red hover:bg-brand-deep-red text-white font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
                  >
                    Subscribe
                  </button>
                </div>

                <button
                  onClick={handleClose}
                  className="mt-5 text-white/30 hover:text-white/60 text-xs transition-colors"
                >
                  No thanks, I never miss a show.
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
