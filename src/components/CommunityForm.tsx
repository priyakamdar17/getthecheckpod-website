"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CommunityForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      city: (form.elements.namedItem("city") as HTMLInputElement).value,
      whoToMeet: (form.elements.namedItem("whoToMeet") as HTMLInputElement).value,
      age: (form.elements.namedItem("age") as HTMLInputElement).value,
      linkedin: (form.elements.namedItem("linkedin") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
    };

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="text-5xl mb-4">🎉</div>
        <h3 className="font-heading text-2xl font-bold uppercase text-foreground">
          You&apos;re In!
        </h3>
        <p className="mt-2 text-muted-foreground">
          Welcome to the Get the Check community. We&apos;ll be in touch soon.
        </p>
        <Button
          onClick={() => setStatus("idle")}
          className="mt-6 bg-brand-red hover:bg-brand-deep-red text-white"
        >
          Submit Another
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="city">What city are you based in?</Label>
        <Input
          id="city"
          name="city"
          type="text"
          required
          placeholder="e.g. San Francisco"
          className="border-border focus-visible:ring-brand-red"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="whoToMeet">Who do you want to meet?</Label>
        <Input
          id="whoToMeet"
          name="whoToMeet"
          type="text"
          required
          placeholder="e.g. Founders, engineers, investors"
          className="border-border focus-visible:ring-brand-red"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="age">How old are you?</Label>
        <Input
          id="age"
          name="age"
          type="number"
          required
          min={13}
          max={120}
          placeholder="e.g. 25"
          className="border-border focus-visible:ring-brand-red"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="linkedin">LinkedIn profile URL</Label>
        <Input
          id="linkedin"
          name="linkedin"
          type="url"
          required
          placeholder="https://linkedin.com/in/yourprofile"
          className="border-border focus-visible:ring-brand-red"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="border-border focus-visible:ring-brand-red"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-brand-red">{errorMsg}</p>
      )}

      <Button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-brand-red hover:bg-brand-deep-red text-white font-medium py-3 text-base"
      >
        {status === "loading" ? "Submitting..." : "Join the Community"}
      </Button>
    </form>
  );
}
