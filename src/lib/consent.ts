/** Client-side cookie-consent state. Analytics only loads after "accepted". */

export const CONSENT_KEY = "cookie-consent";
export const CONSENT_EVENT = "consentchange";
export type ConsentValue = "accepted" | "declined";

export function getConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "accepted" || v === "declined" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: ConsentValue) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CONSENT_KEY, value);
    // Mirror to a cookie so the choice is also visible server-side if needed.
    document.cookie = `${CONSENT_KEY}=${value};path=/;max-age=${60 * 60 * 24 * 365};samesite=lax`;
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
  } catch {
    // ignore storage failures
  }
}
