"use client";
import { useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck, Sparkles } from "lucide-react";

const NewsletterForm = () => {
  const [subscribed, setSubscribed] = useState(false);

  // TODO: send the email to a real endpoint — the API has no newsletter route yet
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubscribed(true);
  };

  if (subscribed) {
    return (
      <p
        role="status"
        className="flex items-center gap-3 rounded-xl border border-primary-400/40 bg-primary-500/15 px-5 py-4 font-medium text-primary-200"
      >
        <CircleCheck className="size-5 shrink-0" aria-hidden="true" />
        Thanks! You&apos;re on the list.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="pt-2">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          aria-label="Email address"
          className="w-full min-w-0 flex-1 rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-base text-white transition-all placeholder:text-gray-500 focus:border-primary-400 focus:ring-4 focus:ring-primary-500/20 focus:outline-none"
        />
        <button
          type="submit"
          className="group flex items-center justify-center gap-3 rounded-xl bg-primary-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary-600/30 transition-all duration-300 hover:bg-primary-400 motion-safe:hover:scale-[1.02]"
        >
          Subscribe
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
      <p className="mt-3 flex items-center gap-1.5 pl-1 text-xs text-gray-400">
        <Sparkles className="size-3 text-primary-400" aria-hidden="true" />
        Unsubscribe anytime. No spam, ever.
      </p>
    </form>
  );
};

export default NewsletterForm;
