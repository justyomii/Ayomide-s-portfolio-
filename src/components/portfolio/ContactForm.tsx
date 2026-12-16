"use client";

import { useState, type FormEvent } from "react";
import { canSubmitFromClient, markClientSubmit } from "@/lib/contact-client";

import { serviceOptions } from "@/lib/contact-services";

export function ContactForm({
  delivery = "server",
}: {
  delivery?: "server" | "email";
}) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    if (delivery === "email") {
      const data = Object.fromEntries(new FormData(form));
      const subject = `Portfolio enquiry — ${String(data.service)}`;
      const body = `${String(data.message)}\n\nFrom: ${String(data.name)}\nReply to: ${String(data.email)}`;
      window.location.href = `mailto:adeyiephrathah@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("success");
      setMessage(
        "Your email draft is ready to open in your email app. Review it and press Send there. If it didn’t open, use the email address above.",
      );
      return;
    }
    const check = canSubmitFromClient();
    if (!check.allowed) {
      setStatus("error");
      setMessage(
        `Please wait ${check.waitSeconds} seconds before sending another message.`,
      );
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) {
        setStatus("error");
        setMessage(
          response.status === 429
            ? "You’ve sent a few messages recently. Please try again in 15 minutes, or email me directly."
            : "Your message couldn’t be sent. Please try again or email adeyiephrathah@gmail.com.",
        );
        return;
      }
      markClientSubmit();
      form.reset();
      setStatus("success");
      setMessage(
        "Thank you — your message has been sent. I’ll reply by email.",
      );
    } catch {
      setStatus("error");
      setMessage(
        "Your message couldn’t be sent. Please check your connection or email adeyiephrathah@gmail.com.",
      );
    }
  }
  return (
    <form
      className="contact-form"
      onSubmit={submit}
      method="post"
      action="/api/contact"
      aria-label="Send Ayomide a message"
      aria-busy={status === "sending"}
    >
      <h2 className="form-title">Or write a little about it.</h2>
      {delivery === "email" && (
        <p className="form-delivery-note">
          This prepares a draft in your email app, ready for you to review and
          send.
        </p>
      )}
      <noscript>
        <p>
          Please email adeyiephrathah@gmail.com directly. This form needs
          JavaScript to send your message.
        </p>
      </noscript>
      <div className="form-row">
        <div>
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder="Full name"
            required
            minLength={2}
          />
        </div>
        <div>
          <label htmlFor="contact-email">Email address</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
          />
        </div>
      </div>
      <label htmlFor="contact-service">What can I help with?</label>
      <select id="contact-service" name="service" defaultValue="" required>
        <option value="" disabled>
          Select a service
        </option>
        {serviceOptions.map((service) => (
          <option key={service}>{service}</option>
        ))}
      </select>
      <label htmlFor="contact-message">A little about what you need</label>
      <textarea
        id="contact-message"
        name="message"
        rows={4}
        placeholder="The work, the challenge, or just what’s on your mind…"
        required
        minLength={20}
        aria-describedby="message-hint"
      />
      <p id="message-hint" className="field-hint">
        At least 20 characters.
      </p>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <button
        className="button button-light form-submit"
        disabled={status === "sending"}
        type="submit"
      >
        {status === "sending"
          ? "Sending your note…"
          : delivery === "email"
            ? "Open email draft"
            : "Send message"}
        <span aria-hidden="true">↗</span>
      </button>
      <div
        className={`form-status ${status}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {message}
      </div>
    </form>
  );
}
