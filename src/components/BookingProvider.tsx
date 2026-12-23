"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";

interface BookingContextValue {
  openBooking: () => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue>({
  openBooking: () => {},
  closeBooking: () => {},
});

export function useBooking() {
  return useContext(BookingContext);
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openBooking = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
  }, []);

  const closeBooking = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    dialog.close();
  }, []);

  // Light-dismiss fallback for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
    };
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => {
        dialog.removeEventListener("close", handleClose);
      };
    }

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const bookingUrl = siteConfig.booking.url;
  const hasLiveBooking = Boolean(bookingUrl);

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking }}>
      {children}

      {/* Native modal <dialog>: no role="dialog" or aria-modal per modern-web-guidance */}
      <dialog
        ref={dialogRef}
        id="consultation-dialog"
        aria-labelledby="booking-dialog-title"
        closedby="any"
        className="overflow-hidden"
      >
        <div className="flex items-start justify-between border-b border-[#101828]/8 px-6 py-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#087F5B]">
              Consultation
            </p>
            <h1
              id="booking-dialog-title"
              className="mt-1 font-display text-xl font-semibold text-[#101828]"
            >
              {siteConfig.booking.sessionTitle}
            </h1>
          </div>
          <button
            type="button"
            onClick={closeBooking}
            aria-label="Close consultation dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#667085] transition-colors hover:bg-[#F8F9FB] hover:text-[#101828] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101828]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {hasLiveBooking ? (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-xl border border-[#101828]/10 bg-[#F8F9FB]">
                <iframe
                  src={`${bookingUrl}?embed=true&layout=month_view`}
                  title="Schedule a Consultation with Valueforth"
                  className="h-[460px] w-full border-0"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#667085]">
                <span>Prefer to open the scheduler directly?</span>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#101828] hover:text-[#087F5B]"
                >
                  Open in {siteConfig.booking.provider}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4 rounded-xl border border-[#101828]/8 bg-[#F8F9FB] px-4 py-3.5 text-sm text-[#475467]">
                <span className="inline-flex items-center gap-2 font-medium text-[#101828]">
                  <Clock className="h-4 w-4 text-[#087F5B]" aria-hidden="true" />
                  30 minutes · Video call
                </span>
                <span className="text-[#101828]/20" aria-hidden="true">
                  |
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#667085]" aria-hidden="true" />
                  No obligation · Senior advisory partner
                </span>
              </div>

              <div>
                <p className="text-sm font-medium text-[#101828]">
                  What we cover on the call:
                </p>
                <ul className="mt-3 space-y-2.5">
                  {siteConfig.booking.sessionDetails.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475467]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#087F5B]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#101828]/8 pt-5 sm:flex-row">
                <Link
                  href="/contact#inquiry-form"
                  onClick={closeBooking}
                  autoFocus
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#101828] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D2939] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101828]"
                >
                  Request a Time via Inquiry Form
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`mailto:${siteConfig.contactEmail}?subject=Consultation%20Request%20%E2%80%94%20Valueforth`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#101828]/14 bg-white px-4 py-3 text-sm font-medium text-[#101828] transition-colors hover:bg-[#F8F9FB]"
                >
                  <Mail className="h-4 w-4 text-[#667085]" aria-hidden="true" />
                  Email Directly
                </a>
              </div>

              <p className="text-xs leading-relaxed text-[#667085]">
                Calendar embed ready: add your free Cal.com or Calendly URL in{" "}
                <code className="rounded bg-[#F8F9FB] px-1.5 py-0.5 text-[11px] text-[#101828]">
                  NEXT_PUBLIC_CAL_URL
                </code>{" "}
                to enable instant live scheduling right inside this dialog.
              </p>
            </div>
          )}
        </div>
      </dialog>
    </BookingContext.Provider>
  );
}
