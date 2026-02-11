"use client";

import { useState } from "react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);

    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (res.ok) {
      setSuccess(true);
      e.currentTarget.reset();
    }

    setLoading(false);
  };

  return (
    <section className="container mx-auto max-w-xl px-4 py-16">
      <h1 className="text-3xl font-bold">Contact Me</h1>
      <p className="mt-2 text-muted-foreground">
        Let’s talk about your project or collaboration.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <input
          name="name"
          type="text"
          placeholder="Full Name"
          required
          className="w-full rounded-lg border border-input bg-background px-4 py-3"
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          required
          className="w-full rounded-lg border border-input bg-background px-4 py-3"
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows={5}
          required
          className="w-full rounded-lg border border-input bg-background px-4 py-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-primary py-3 text-primary-foreground hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Message 📬"}
        </button>

        {success && (
          <p className="text-sm text-green-600">
            Message sent successfully!
          </p>
        )}
      </form>
    </section>
  );
}