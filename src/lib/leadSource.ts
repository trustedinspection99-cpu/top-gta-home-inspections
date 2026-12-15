/**
 * Lead source ("Came from") for bookings, owner approved 2026-11-09.
 * Tracker.tsx remembers how the visit started (first page, referrer, utm tags) in sessionStorage;
 * the booking forms send it to save-booking, which adds a "Came from" line to the booking email,
 * and log a booking_submit event so the admin dashboard marks the visit as converted.
 * Every step is best-effort: a failure here never blocks a booking.
 */
import { supabase } from "@/lib/supabase";

const VISIT_KEY = "asads_visit";
const SESSION_KEY = "asads_session";

export interface Visit {
  source: string;
  landing: string;
  referrer: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
}

export function rememberVisit(v: Visit) {
  try {
    if (!sessionStorage.getItem(VISIT_KEY)) sessionStorage.setItem(VISIT_KEY, JSON.stringify(v));
  } catch {
    /* storage blocked */
  }
}

export function getCameFrom(form: string) {
  let visit: Partial<Visit> = {};
  let sessionId: string | null = null;
  try {
    visit = JSON.parse(sessionStorage.getItem(VISIT_KEY) || "{}");
    sessionId = sessionStorage.getItem(SESSION_KEY);
  } catch {
    /* storage blocked */
  }
  return { ...visit, form, booked_on: window.location.pathname, session_id: sessionId };
}

/**
 * Google Analytics 4 event (G-TKXFBJVC2E, loaded through the Tag Manager Google tag GTM-W8V7F7N4).
 * Sent as a gtag-style command on the shared dataLayer. Best-effort: never throws, never blocks a booking.
 * Added 2026-12-07 (owner request): booking/contact submissions = "generate_lead", phone taps = "phone_click".
 */
export function gaEvent(name: string, params: Record<string, unknown> = {}) {
  try {
    const w = window as unknown as { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    const gtag = function (..._args: unknown[]) {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    gtag("event", name, { page_path: window.location.pathname, ...params });
  } catch {
    /* analytics must never break the site */
  }
}

let phoneTapsTracked = false;
/** Count taps on any (647) 801-9311 phone link, site-wide. Safe to call more than once. */
export function trackPhoneTaps() {
  if (phoneTapsTracked) return;
  phoneTapsTracked = true;
  try {
    document.addEventListener(
      "click",
      (e) => {
        const link = (e.target as Element | null)?.closest?.('a[href^="tel:"]');
        if (link) gaEvent("phone_click", { link_text: (link.textContent || "").trim().slice(0, 60) });
      },
      true,
    );
  } catch {
    /* ignore */
  }
}

/** A form submission that failed (server error or network). Sent so drop-offs caused by errors show up in GA (2026-12-15). */
export function formError(form: string, status: number) {
  gaEvent("form_error", { form, status });
}

let formFieldsTracked = false;
/**
 * Which field visitors reach before leaving a form (owner request 2026-12-15). Sends only the form and field names,
 * never what was typed: "form_field" the first time each field is focused on a page, "form_invalid" when the browser
 * blocks a submit for a missing required field, and "form_submit_attempt" when Submit is pressed.
 */
export function trackFormFields() {
  if (formFieldsTracked) return;
  formFieldsTracked = true;
  try {
    const seen = new Set<string>();
    const formName = (f: HTMLFormElement | null) => (f ? f.id || f.getAttribute("name") || f.getAttribute("aria-label") || "form" : "none");
    const fieldName = (el: Element) => (el as HTMLInputElement).name || el.id || el.tagName.toLowerCase();
    document.addEventListener(
      "focusin",
      (e) => {
        const el = e.target as HTMLElement | null;
        if (!el || !el.matches?.("input, select, textarea")) return;
        const form = el.closest("form");
        if (!form || (el as HTMLInputElement).type === "hidden") return;
        const key = `${window.location.pathname}|${formName(form)}|${fieldName(el)}`;
        if (seen.has(key)) return;
        seen.add(key);
        gaEvent("form_field", { form_name: formName(form), field_name: fieldName(el) });
      },
      true,
    );
    document.addEventListener(
      "invalid",
      (e) => {
        const el = e.target as HTMLElement | null;
        if (el) gaEvent("form_invalid", { form_name: formName(el.closest("form")), field_name: fieldName(el) });
      },
      true,
    );
    document.addEventListener("submit", (e) => gaEvent("form_submit_attempt", { form_name: formName(e.target as HTMLFormElement) }), true);
  } catch {
    /* ignore */
  }
}

export function logBookingSubmit(form: string) {
  gaEvent("generate_lead", { form });
  try {
    const sessionId = sessionStorage.getItem(SESSION_KEY);
    if (!sessionId) return;
    supabase
      .from("visitor_events")
      .insert({ session_id: sessionId, type: "booking_submit", page: window.location.pathname, data: { form } })
      .then();
  } catch {
    /* never block a booking */
  }
}
