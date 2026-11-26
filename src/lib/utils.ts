import { clsx, type ClassValue } from "clsx";
export const cn = (...v: ClassValue[]) => clsx(v);
export const img = (name: string) => `/images/${name}.jpg`;
export const pad = (n: number) => String(n).padStart(2, "0");
/** strip *emphasis* markers for plain-text uses (meta tags, aria-labels, search) */
export const plain = (s: string) => s.replace(/\*/g, "");
