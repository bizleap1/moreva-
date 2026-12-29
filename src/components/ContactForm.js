"use client";

import { useState } from "react";
import { site } from "@/data/site";

const INITIAL = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [statusNote, setStatusNote] = useState("");

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (statusNote) setStatusNote("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (form.phone.trim()) {
      const digits = form.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
      if (!/^[6-9]\d{9}$/.test(digits)) {
        next.phone = "Enter a valid 10-digit Indian mobile number.";
      }
    }
    if (!form.subject) next.subject = "Select a subject.";
    if (!form.message.trim()) next.message = "Enter your message.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatusNote(
      `Contact API (/api/contact) is being connected. Please email ${site.email} or call ${site.phone} for immediate support.`
    );
  }

  const isOrderSupport = form.subject === "Order Support";

  return (
    <form className="b2b-form contact-form" onSubmit={handleSubmit} noValidate>
      <div className="checkout-row-2">
        <div className="checkout-field">
          <label htmlFor="ct-name">Full Name</label>
          <input
            id="ct-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            required
          />
          {errors.name && <p className="checkout-error">{errors.name}</p>}
        </div>

        <div className="checkout-field">
          <label htmlFor="ct-email">Email Address</label>
          <input
            id="ct-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            required
          />
          {errors.email && <p className="checkout-error">{errors.email}</p>}
        </div>
      </div>

      <div className="checkout-row-2">
        <div className="checkout-field">
          <label htmlFor="ct-phone">Phone Number (optional)</label>
          <input
            id="ct-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="10-digit mobile"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <p className="checkout-error">{errors.phone}</p>}
        </div>

        <div className="checkout-field">
          <label htmlFor="ct-subject">Subject</label>
          <select
            id="ct-subject"
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            required
          >
            <option value="">Select subject</option>
            <option value="Product">Product</option>
            <option value="Order Support">Order Support</option>
            <option value="Wholesale">Wholesale</option>
            <option value="Other">Other</option>
          </select>
          {errors.subject && <p className="checkout-error">{errors.subject}</p>}
        </div>
      </div>

      {isOrderSupport && (
        <p className="contact-order-hint">
          Please include your order number in your message so we can check your order
          faster.
        </p>
      )}

      <div className="checkout-field">
        <label htmlFor="ct-msg">Message</label>
        <textarea
          id="ct-msg"
          rows={3}
          placeholder={
            isOrderSupport
              ? "Include your order number and how we can help."
              : "How can we help?"
          }
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          required
        />
        {errors.message && <p className="checkout-error">{errors.message}</p>}
      </div>

      <button type="submit" className="button inner-primary-btn b2b-submit">
        Send Message
      </button>

      {statusNote && (
        <p className="auth-status-note" role="status">
          {statusNote}
        </p>
      )}
    </form>
  );
}
