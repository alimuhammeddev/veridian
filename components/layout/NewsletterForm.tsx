"use client";

import { motion } from "framer-motion";
import { ArrowRight, CircleAlert, CircleCheck } from "lucide-react";
import { useId, useState } from "react";
import { isValidEmail } from "@/lib/validation";

type Status = "idle" | "error" | "success";

export function NewsletterForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = email.trim();
    if (!value) {
      setStatus("error");
      setMessage("Please enter your email address.");
      return;
    }
    if (!isValidEmail(value)) {
      setStatus("error");
      setMessage("That doesn’t look like a valid email address — please check and try again.");
      return;
    }
    setStatus("success");
    setMessage(
      "Thank you — your address is valid. Newsletter delivery isn’t connected on this demonstration site yet, so no subscription has been stored."
    );
    setEmail("");
  }

  const inputId = `${id}-email`;
  const msgId = `${id}-msg`;

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <label htmlFor={inputId} className="eyebrow text-sage">
        The Veridian Briefing
      </label>
      <div
        className={`mt-4 flex items-center border-b transition-colors duration-500 ${
          status === "error" ? "border-[#e0a38f]" : "border-ivory/30 focus-within:border-ivory"
        }`}
      >
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby={status !== "idle" ? msgId : undefined}
          className="min-w-0 flex-1 bg-transparent py-4 text-base text-ivory placeholder:text-ivory/40 focus:outline-none"
        />
        <button
          type="submit"
          className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ivory text-evergreen transition-colors hover:bg-sage"
          aria-label="Subscribe to the newsletter"
        >
          <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5" />
        </button>
      </div>
      <div aria-live="polite" className="mt-3 min-h-12 text-sm leading-relaxed">
        {status === "idle" ? (
          <p className="text-ivory/50">Quarterly perspectives on climate, ESG and environmental strategy.</p>
        ) : (
          <motion.p
            key={status + message}
            id={msgId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-start gap-2 ${status === "error" ? "text-[#f0b8a6]" : "text-sage"}`}
          >
            {status === "error" ? (
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            {message}
          </motion.p>
        )}
      </div>
    </form>
  );
}
