/**
 * Nova Seafood Restaurant — business details.
 * Backed by src/data/site-data.json (editable via the admin backend).
 */
import siteData from "./site-data.json";

export interface HoursRow {
  days: string;
  open?: string; // "10:00" (24h)
  close?: string; // "22:00" (24h)
  closed?: boolean;
}

export interface SiteData {
  name: string;
  shortName: string;
  address: {
    street: string;
    locality: string;
    postalCode: string;
    country: string;
    countryCode: string;
  };
  landmarkName: string;
  landmark: string;
  phoneDisplay: string;
  phoneE164: string;
  whatsapp: string;
  whatsappMessage: string;
  email: string;
  cuisine: string[];
  hours: HoursRow[];
  hoursNote: string | null;
  googleProfileUrl: string;
  directionsUrl: string;
  mapEmbedUrl: string;
  tripadvisorUrl: string;
  social: { label: string; url: string }[];
  geo: { lat: number; lng: number } | null;
}

export const site = siteData as SiteData;

export function whatsappUrl(message: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function formatTime(hhmm: string): string {
  const [hRaw, m = "00"] = hhmm.split(":");
  const h = Number(hRaw);
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m === "00" ? "" : `:${m}`} ${suffix}`;
}
