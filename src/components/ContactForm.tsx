"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";

type SubmitState = "idle" | "submitting" | "success" | "demo-ready" | "error";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  // Sync aria-invalid, aria-describedby, and polite live region with :user-invalid
  // per modern-web-guidance (validate-input-after-interaction)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let announcedField: Element | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announceError = (el: HTMLElement) => {
      const errorId = el.dataset.error;
      const announcer = announcerRef.current;
      if (!errorId || !announcer) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const labelEl = form.querySelector(`label[for="${el.id}"]`);
      const labelText = labelEl ? `${labelEl.textContent?.trim()}: ` : "";
      clearTimeout(announceTimer);
      announcer.textContent = "";
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = labelText + (errorEl.textContent?.trim() || "");
      }, 450);
    };

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const syncAria = (target: EventTarget | null, announce = false) => {
      if (!(target instanceof HTMLElement)) return;
      if (!target.matches("input, select, textarea")) return;
      const control = target as
        | HTMLInputElement
        | HTMLSelectElement
        | HTMLTextAreaElement;

      const invalid = supportsUserInvalid
        ? control.matches(":user-invalid")
        : control.classList.contains("user-invalid-fallback");

      if (invalid) {
        if (announce && !announced.has(control)) {
          announceError(control);
          announced.add(control);
        }
        control.setAttribute("aria-invalid", "true");
        linkError(control, true);
        flagged.add(control);
      } else if (flagged.has(control) || control.getAttribute("aria-invalid") !== "true") {
        control.setAttribute("aria-invalid", "false");
        linkError(control, false);
        flagged.delete(control);
        announced.delete(control);
        if (announcedField === control && announcerRef.current) {
          clearTimeout(announceTimer);
          announcerRef.current.textContent = "";
        }
      }
    };

    form.querySelectorAll("input, select, textarea").forEach((el) => {
      if (el.getAttribute("type") !== "hidden") {
        el.setAttribute("aria-invalid", "false");
      }
    });

    const onBlur = (e: Event) => {
      if (!supportsUserInvalid && e.target instanceof HTMLElement && e.target.matches("input, select, textarea")) {
        const ctrl = e.target as HTMLInputElement;
        if (ctrl.value) {
          ctrl.classList.toggle("user-invalid-fallback", !ctrl.validity.valid);
          ctrl.classList.toggle("user-valid-fallback", ctrl.validity.valid);
        }
      }
      syncAria(e.target, true);
    };

    const onInput = (e: Event) => {
      if (!supportsUserInvalid && e.target instanceof HTMLElement && e.target.classList.contains("user-invalid-fallback")) {
        const ctrl = e.target as HTMLInputElement;
        ctrl.classList.toggle("user-invalid-fallback", !ctrl.validity.valid);
        ctrl.classList.toggle("user-valid-fallback", ctrl.validity.valid);
      }
      syncAria(e.target, false);
    };

    const onInvalid = (e: Event) => {
      if (e.target instanceof HTMLElement) {
        if (!supportsUserInvalid) {
          e.target.classList.add("user-invalid-fallback");
        }
        announced.add(e.target);
        syncAria(e.target, false);
      }
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput, true);
    form.addEventListener("change", onBlur, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput, true);
      form.removeEventListener("change", onBlur, true);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const focusArea = String(formData.get("focus") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(
      `Valueforth Inquiry — ${company || name}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company || "—"}\nArea of Interest: ${focusArea || "General Advisory"}\n\nMessage:\n${message}`
    );
    setMailtoHref(`mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`);

    // If Web3Forms key is not yet configured, provide a clean preview + mailto path
    if (!siteConfig.contactForm.accessKey) {
      setStatus("demo-ready");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      formData.append("access_key", siteConfig.contactForm.accessKey);
      formData.append("subject", `New Valueforth Inquiry from ${name}`);
      formData.append("from_name", "Valueforth Website");

      const response = await fetch(siteConfig.contactForm.endpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(
          result.message ||
            "We couldn't submit your inquiry right now. Please email us directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "A network error occurred while sending your message. Please try again or email us directly."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-[#087F5B]/25 bg-white p-8 shadow-xs">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#087F5B]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold text-[#101828]">
          Message received.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#475467]">
          Thank you for reaching out to Valueforth. A partner will review your
          note and respond within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#101828]/14 px-4 py-2.5 text-sm font-medium text-[#101828] transition-colors hover:bg-[#F8F9FB]"
        >
          Send another message
        </button>
      </div>
    );
  }

  if (status === "demo-ready") {
    return (
      <div className="rounded-2xl border border-[#087F5B]/25 bg-white p-8 shadow-xs">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#087F5B]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold text-[#101828]">
          Your message is ready to send.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#475467]">
          Direct email delivery activates automatically once you add your free
          Web3Forms key in{" "}
          <code className="rounded bg-[#F8F9FB] px-1.5 py-0.5 text-xs text-[#101828]">
            NEXT_PUBLIC_WEB3FORMS_KEY
          </code>
          . In the meantime, send your pre-filled inquiry in one click:
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[#101828] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D2939]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open Pre-Filled Email
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex cursor-pointer items-center rounded-lg border border-[#101828]/14 px-4 py-2.5 text-sm font-medium text-[#101828] transition-colors hover:bg-[#F8F9FB]"
          >
            Back to form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      id="inquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#101828]/10 bg-white p-6 shadow-xs sm:p-8"
    >
      {/* Single polite live region for screen reader validation feedback */}
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      {/* Honeypot spam protection field for Web3Forms */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="mb-6">
        <h2 className="font-display text-xl font-semibold text-[#101828]">
          Send us a message
        </h2>
        <p className="mt-1 text-sm text-[#667085]">
          Tell us where your business is headed and how we can help. We reply
          within one business day.
        </p>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-[#B42318]/20 bg-[#FEF3F2] px-4 py-3 text-sm text-[#B42318]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-[#101828]"
          >
            Full name <span className="text-[#087F5B]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            placeholder="Jordan Taylor"
            data-error="contact-name-error"
            className="vf-input mt-1.5"
          />
          <div id="contact-name-error" className="vf-error-msg">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Error: Please enter your full name.</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-[#101828]"
          >
            Work email <span className="text-[#087F5B]">*</span>
          </label>
          <span
            id="contact-email-hint"
            className="mt-0.5 block text-xs text-[#667085]"
          >
            Format: name@company.com
          </span>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jordan@company.com"
            aria-describedby="contact-email-hint"
            data-error="contact-email-error"
            className="vf-input mt-1.5"
          />
          <div id="contact-email-error" className="vf-error-msg">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Error: Enter a valid email address such as name@company.com.</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-medium text-[#101828]"
          >
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Acme Holdings"
            className="vf-input mt-1.5"
          />
        </div>

        <div>
          <label
            htmlFor="contact-focus"
            className="block text-sm font-medium text-[#101828]"
          >
            Primary focus
          </label>
          <select
            id="contact-focus"
            name="focus"
            defaultValue=""
            className="vf-input mt-1.5"
          >
            <option value="">Select an area…</option>
            <option value="Accounting & Financial Operations">
              Accounting & Financial Operations
            </option>
            <option value="Fractional CFO & Advisory">
              Fractional CFO & Advisory
            </option>
            <option value="Financial Systems Implementation">
              Financial Systems Implementation
            </option>
            <option value="AI & Business Automation">
              AI & Business Automation
            </option>
            <option value="Financial Planning & Analysis">
              Financial Planning & Analysis
            </option>
            <option value="Business Growth & Strategy">
              Business Growth & Strategy
            </option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-[#101828]"
        >
          How can we help? <span className="text-[#087F5B]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          rows={4}
          placeholder="Share a brief overview of your business, current financial stack, or goals for the next 6–12 months."
          data-error="contact-message-error"
          className="vf-input mt-1.5 resize-y"
        />
        <div id="contact-message-error" className="vf-error-msg">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Error: Please share at least a brief sentence (10+ characters).</span>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#667085]">
          Protected against spam · Your information stays strictly confidential.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#101828] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D2939] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send Message"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
