import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Génère un ID unique (mock / frontend)
 */
export function generateId(prefix: string = "ride"): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Formate une distance (km)
 */
export function formatDistance(distance: number): string {
  if (!distance || distance <= 0) return "—";
  return `${distance.toFixed(1)} km`;
}

/**
 * Formate une durée (minutes)
 */
export function formatDuration(minutes: number): string {
  if (!minutes || minutes <= 0) return "—";
  return `${minutes} min`;
}

/**
 * Formate un prix (XOF)
 */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA";
}


export function formatCurrency(amount: number): string {
  if (amount === null || amount === undefined) return "—";

  return new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 0,
  }).format(amount) + " FCFA";
}


export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(date));
}


export function getTimeAgo(date: string | Date) {
  const seconds = Math.floor(
    (Date.now() - new Date(date).getTime()) / 1000
  );

  const intervals = [
    { label: "an", seconds: 31536000 },
    { label: "mois", seconds: 2592000 },
    { label: "jour", seconds: 86400 },
    { label: "heure", seconds: 3600 },
    { label: "minute", seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return `il y a ${count} ${interval.label}${count > 1 ? "s" : ""}`;
    }
  }

  return "à l’instant";
}

export const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));



