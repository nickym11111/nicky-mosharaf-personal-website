"use client";

import { useState } from "react";

const socialLinks = [
  { platform: "GitHub", handle: "github.com/nickymosharaf", url: "https://github.com/nickymosharaf" },
  { platform: "LinkedIn", handle: "linkedin.com/in/nickymosharaf", url: "https://linkedin.com/in/nickymosharaf" },
  { platform: "Email", handle: "nicky.mosharaf@gmail.com", url: "mailto:nicky.mosharaf@gmail.com" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (_formData: FormData) => {
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 px-8 border-t border-stone-100">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-3">Contact</p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-900">
            Get in touch
          </h2>
        </div>

        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4 space-y-5">
            {socialLinks.map((link) => (
              <div key={link.platform}>
                <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">
                  {link.platform}
                </p>
                <a
                  href={link.url}
                  target={link.platform !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="text-sm text-stone-700 hover:text-green border-b border-transparent hover:border-green transition-colors duration-200 pb-0.5"
                >
                  {link.handle}
                </a>
              </div>
            ))}
          </div>

          <div className="md:col-span-8">
            {submitted ? (
              <div className="py-12">
                <p className="font-serif text-xl text-stone-900 mb-2">Message received.</p>
                <p className="text-sm text-stone-500 mb-6">I&apos;ll be in touch soon.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-sm text-green hover:text-green-hover border-b border-green pb-0.5 transition-colors duration-200"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form action={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-stone-400 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Jane Smith"
                      className="w-full px-0 py-3 border-b border-stone-200 bg-transparent text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:border-green transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-stone-400 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="jane@example.com"
                      className="w-full px-0 py-3 border-b border-stone-200 bg-transparent text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:border-green transition-colors duration-200"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-400 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Say hello..."
                    className="w-full px-0 py-3 border-b border-stone-200 bg-transparent text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:border-green transition-colors duration-200 resize-none"
                  />
                </div>
                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-8 py-3 bg-green text-white text-sm font-medium tracking-wide hover:bg-green-hover transition-colors duration-200"
                  >
                    Send
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
