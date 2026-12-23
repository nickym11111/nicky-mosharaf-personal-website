"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL, GITHUB, LINKEDIN, sendMessage } from "@/lib/sendMessage";

const field =
  "w-full rounded-xl border border-[#5a4d72] bg-[#3a2f4f] px-4 py-3 text-[#f7eedf] placeholder:text-[#b3a8c6] focus:border-[#f7eedf] focus:outline-none";

/**
 * The contact form at the bottom of the home page. A link to /?about=<topic>#hi (the case study pages
 * use one) fills in the subject as "About <topic>", so I know which page someone wrote from.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const subject = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const about = new URLSearchParams(window.location.search).get("about")?.trim().slice(0, 80);
    if (about && subject.current && !subject.current.value) subject.current.value = `About ${about}`;
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const result = await sendMessage(new FormData(form));
    if (result === "sent") form.reset();
    setStatus(result === "mailto" ? "idle" : result);
  };

  if (status === "sent") {
    return (
      <div>
        <p className="font-display text-2xl">Message sent. Thanks for saying hi.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-4 text-sm underline underline-offset-4">
          Write another
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={onSubmit} className="grid max-w-2xl gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm">
          Your email
          <input type="email" name="email" required placeholder="you@example.com" className={field} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          Subject
          <input ref={subject} type="text" name="subject" placeholder="Hello!" className={field} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
          Message
          <textarea name="message" required rows={5} placeholder="Say hi…" className={`${field} resize-none`} />
        </label>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-full bg-[#f7eedf] px-6 py-3 font-semibold text-[#2e2440] hover:bg-white disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send"}
          </button>
          {status === "error" && (
            <span role="alert" className="text-sm text-[#d8cfe6]">
              Couldn&apos;t send. Email me at {EMAIL} instead.
            </span>
          )}
        </div>
      </form>
      <div className="flex flex-wrap gap-3 text-[15px]">
        <a href={`mailto:${EMAIL}`} className="rounded-full border border-[#8b7fa3] px-5 py-3 hover:border-[#f7eedf]">
          {EMAIL}
        </a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#8b7fa3] px-5 py-3 hover:border-[#f7eedf]">
          LinkedIn
        </a>
        <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#8b7fa3] px-5 py-3 hover:border-[#f7eedf]">
          GitHub
        </a>
      </div>
    </div>
  );
}
