"use client";

import { useState } from "react";

const WHOLESALE_EMAIL = "Info@sukrutorganic.com";

const INITIAL = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  businessType: "",
  products: "",
  quantity: "",
  location: "",
  requirements: "",
};

export default function WholesaleForm() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState({ type: "", message: "" });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitState.message) setSubmitState({ type: "", message: "" });
  }

  function validate() {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Enter your full name.";
    if (!form.businessName.trim()) next.businessName = "Enter your business name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    const digits = form.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      next.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!form.businessType) next.businessType = "Select a business type.";
    if (!form.products) next.products = "Select a required product.";
    if (!form.quantity.trim()) next.quantity = "Enter estimated quantity.";
    if (!form.location.trim()) next.location = "Enter delivery city or state.";
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setSubmitState({
        type: "error",
        message: "Please complete all required fields highlighted above.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitState({
      type: "pending",
      message: `Wholesale enquiry API (/api/wholesale) is being connected and cannot submit online yet. Please email ${WHOLESALE_EMAIL} directly with your requirements.`,
    });
    setIsSubmitting(false);
  }

  return (
    <form className="b2b-form" onSubmit={handleSubmit} noValidate>
      <fieldset className="jivanti-form-group">
        <legend>Business Details</legend>

        <div className="checkout-row-2">
          <div className="checkout-field">
            <label htmlFor="ws-name">
              Full Name <span className="jivanti-req" aria-hidden="true">*</span>
            </label>
            <input
              id="ws-name"
              type="text"
              value={form.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              required
            />
            {errors.fullName && <p className="checkout-error">{errors.fullName}</p>}
          </div>

          <div className="checkout-field">
            <label htmlFor="ws-biz">
              Business Name <span className="jivanti-req" aria-hidden="true">*</span>
            </label>
            <input
              id="ws-biz"
              type="text"
              value={form.businessName}
              onChange={(e) => update("businessName", e.target.value)}
              aria-invalid={Boolean(errors.businessName)}
              required
            />
            {errors.businessName && (
              <p className="checkout-error">{errors.businessName}</p>
            )}
          </div>
        </div>

        <div className="checkout-row-2">
          <div className="checkout-field">
            <label htmlFor="ws-email">
              Email Address <span className="jivanti-req" aria-hidden="true">*</span>
            </label>
            <input
              id="ws-email"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              required
            />
            {errors.email && <p className="checkout-error">{errors.email}</p>}
          </div>

          <div className="checkout-field">
            <label htmlFor="ws-phone">
              Phone Number <span className="jivanti-req" aria-hidden="true">*</span>
            </label>
            <input
              id="ws-phone"
              type="tel"
              inputMode="numeric"
              placeholder="10-digit mobile"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              required
            />
            {errors.phone && <p className="checkout-error">{errors.phone}</p>}
          </div>
        </div>

        <div className="checkout-field">
          <label htmlFor="ws-type">
            Business Type <span className="jivanti-req" aria-hidden="true">*</span>
          </label>
          <select
            id="ws-type"
            value={form.businessType}
            onChange={(e) => update("businessType", e.target.value)}
            aria-invalid={Boolean(errors.businessType)}
            required
          >
            <option value="">Select type</option>
            <option value="Retail / Store">Retail / Store</option>
            <option value="Ayurveda & Wellness">Ayurveda &amp; Wellness</option>
            <option value="Food & Beverage">Food &amp; Beverage</option>
            <option value="Distributor">Distributor</option>
            <option value="Other">Other</option>
          </select>
          {errors.businessType && (
            <p className="checkout-error">{errors.businessType}</p>
          )}
        </div>
      </fieldset>

      <fieldset className="jivanti-form-group">
        <legend>Product Requirements</legend>

        <div className="checkout-row-2">
          <div className="checkout-field">
            <label htmlFor="ws-products">
              Required Product <span className="jivanti-req" aria-hidden="true">*</span>
            </label>
            <select
              id="ws-products"
              value={form.products}
              onChange={(e) => update("products", e.target.value)}
              aria-invalid={Boolean(errors.products)}
              required
            >
              <option value="">Select product</option>
              <option value="Jivanti (Leptadenia reticulata)">
                Jivanti (Leptadenia reticulata)
              </option>
              <option value="Moringa Leaf Powder">Moringa Leaf Powder</option>
              <option value="Super Moringa Tablets">Super Moringa Tablets</option>
              <option value="Multiple / Custom">Multiple / Custom</option>
            </select>
            {errors.products && <p className="checkout-error">{errors.products}</p>}
          </div>

          <div className="checkout-field">
            <label htmlFor="ws-qty">
              Estimated Quantity <span className="jivanti-req" aria-hidden="true">*</span>
            </label>
            <input
              id="ws-qty"
              type="text"
              placeholder="e.g., 25 kg or 200 units"
              value={form.quantity}
              onChange={(e) => update("quantity", e.target.value)}
              aria-invalid={Boolean(errors.quantity)}
              required
            />
            {errors.quantity && <p className="checkout-error">{errors.quantity}</p>}
          </div>
        </div>

        <div className="checkout-field">
          <label htmlFor="ws-location">
            Delivery Location <span className="jivanti-req" aria-hidden="true">*</span>
          </label>
          <input
            id="ws-location"
            type="text"
            placeholder="City, State"
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            aria-invalid={Boolean(errors.location)}
            required
          />
          {errors.location && <p className="checkout-error">{errors.location}</p>}
        </div>

        <div className="checkout-field">
          <label htmlFor="ws-msg">
            Additional Requirements <span className="jivanti-optional">(Optional)</span>
          </label>
          <textarea
            id="ws-msg"
            rows={3}
            placeholder="Share required form, packaging preferences, or other notes."
            value={form.requirements}
            onChange={(e) => update("requirements", e.target.value)}
          />
        </div>
      </fieldset>

      <button type="submit" className="b2b-submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit Enquiry"}
      </button>

      {submitState.message && (
        <p
          className={
            submitState.type === "error"
              ? "auth-status-note jivanti-status-error"
              : "auth-status-note"
          }
          role="status"
        >
          {submitState.message}
        </p>
      )}
    </form>
  );
}
