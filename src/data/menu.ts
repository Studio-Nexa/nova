/**
 * Nova Seafood Restaurant — menu & prices (LKR).
 * Backed by src/data/menu-data.json (editable via the admin backend).
 */
import type { ImageMetadata } from "astro";
import menuData from "./menu-data.json";

export type Dietary = "vegetarian" | "vegan" | "spicy" | "contains-nuts" | "gluten-free";

export interface MenuItemRecord {
  name: string;
  description?: string;
  /** Price in LKR, e.g. 3400 → "LKR 3,400" */
  price?: number;
  /** Used instead of a number, e.g. "Day Price" */
  priceLabel?: string;
  /** e.g. "50ml", "150ml" */
  unit?: string;
  /** Path relative to src/assets/photos/, e.g. "menu/beer-lion.jpg" */
  imagePath?: string;
  imageAlt?: string;
  badge?: string;
  dietary?: Dietary[];
  verified: boolean;
}

export interface MenuItem extends MenuItemRecord {
  image?: ImageMetadata;
}

export interface MenuCategory {
  id: string;
  title: string;
  intro?: string;
  items: MenuItem[];
}

const photoModules = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/photos/**/*.{jpg,jpeg,png,webp}",
  { eager: true },
);

function resolveMenuImage(imagePath?: string): ImageMetadata | undefined {
  if (!imagePath) return undefined;
  const clean = imagePath.replace(/^\/+/, "");
  const mod = photoModules[`/src/assets/photos/${clean}`];
  return mod?.default;
}

export const priceNote: string | null = menuData.priceNote ?? null;
export const marketNote: string | null = menuData.marketNote ?? null;

export const menu: MenuCategory[] = (menuData.categories as (Omit<MenuCategory, "items"> & { items: MenuItemRecord[] })[]).map(
  (cat) => ({
    ...cat,
    items: cat.items.map((item) => ({
      ...item,
      image: resolveMenuImage(item.imagePath),
    })),
  }),
);

export const DIETARY_LABEL: Record<Dietary, string> = {
  vegetarian: "Vegetarian",
  vegan: "Vegan",
  spicy: "Spicy",
  "contains-nuts": "Contains nuts",
  "gluten-free": "Gluten-free",
};

export function formatPrice(item: MenuItem): string | null {
  if (typeof item.price === "number" && Number.isFinite(item.price)) {
    return `LKR ${item.price.toLocaleString("en-US")}`;
  }
  return item.priceLabel?.trim() || null;
}

export const isLive = (item: MenuItem): boolean => item.verified && formatPrice(item) !== null;
export const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === "true";
export const hasDrafts = menu.some((c) => c.items.some((i) => !isLive(i)));

export function visibleMenu(): MenuCategory[] {
  return menu
    .map((cat) => ({ ...cat, items: showDrafts ? cat.items : cat.items.filter(isLive) }))
    .filter((cat) => cat.items.length > 0);
}
