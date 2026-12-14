/**
 * Gallery registry — curated food, restaurant, and guest photos for /gallery/.
 */
import type { ImageMetadata } from "astro";

export type GalleryCategory = "food" | "restaurant" | "people";

export interface GalleryEntry {
  file: string;
  caption: string;
  alt: string;
  category: GalleryCategory;
  cls?: string;
}

export interface GalleryItem extends GalleryEntry {
  src: ImageMetadata;
}

const modules = import.meta.glob<{ default: ImageMetadata }>("/src/assets/photos/gallery/*.jpg", {
  eager: true,
});

function resolveImage(file: string): ImageMetadata {
  const mod = modules[`/src/assets/photos/gallery/${file}`];
  if (!mod) {
    throw new Error(`Missing gallery image: ${file}`);
  }
  return mod.default;
}

export const GALLERY_CATEGORIES: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All photos" },
  { id: "food", label: "Food & Catch" },
  { id: "restaurant", label: "Restaurant & Garden" },
  { id: "people", label: "Guests & Moments" },
];

const entries: GalleryEntry[] = [
  {
    file: "food-grilled-lobster-prawns.jpg",
    caption: "Grilled lobster & prawns",
    alt: "Grilled lobster and king prawns served on a platter",
    category: "food",
    cls: "col-span-2 row-span-2 lg:col-span-2 lg:row-span-2",
  },
  {
    file: "place-garden-night.jpg",
    caption: "Garden seating at night",
    alt: "Outdoor garden tables lit warmly at night at Nova",
    category: "restaurant",
    cls: "col-span-1 row-span-1 lg:col-span-1 lg:row-span-2",
  },
  {
    file: "food-chilli-crab.jpg",
    caption: "Chilli crab",
    alt: "Whole Sri Lankan chilli crab garnished with herbs",
    category: "food",
  },
  {
    file: "people-guests-catch.jpg",
    caption: "Picking the evening catch",
    alt: "Smiling guests holding fresh lobster and fish before grilling",
    category: "people",
  },
  {
    file: "food-sri-lankan-curry.jpg",
    caption: "Sri Lankan curry & rice",
    alt: "Sri Lankan curry served with steamed rice, salad and papadam",
    category: "food",
  },
  {
    file: "food-fresh-catch-platter.jpg",
    caption: "Today's fresh catch",
    alt: "Fresh fish, lobster and crab ready for the grill",
    category: "food",
    cls: "col-span-2 row-span-1 lg:col-span-2",
  },
  {
    file: "place-exterior-dusk.jpg",
    caption: "Nova at dusk",
    alt: "Nova Seafood Restaurant lit up at dusk on Beach Road",
    category: "restaurant",
  },
  {
    file: "food-prawn-skewers.jpg",
    caption: "Grilled prawn skewers",
    alt: "Chargrilled prawn skewers on a bed of vegetables",
    category: "food",
  },
  {
    file: "people-guest-fish-platter.jpg",
    caption: "Fresh off the grill",
    alt: "Smiling guest with a whole grilled fish and seafood platter",
    category: "people",
  },
  {
    file: "food-roti-basket.jpg",
    caption: "Freshly made roti",
    alt: "Basket of warm Sri Lankan roti",
    category: "food",
  },
  {
    file: "place-railway-sign.jpg",
    caption: "Beside the Bentota line",
    alt: "Nova Seafood Restaurant and sign along the Bentota railway line",
    category: "restaurant",
    cls: "col-span-2 row-span-1 lg:col-span-2",
  },
  {
    file: "food-snapper-lime-herbs.jpg",
    caption: "Whole grilled snapper",
    alt: "Whole grilled fish topped with lime slices and fresh herbs",
    category: "food",
  },
  {
    file: "people-staff-fresh-catch.jpg",
    caption: "Table-side catch selection",
    alt: "Staff member presenting a platter of fresh lobster, prawns and fish",
    category: "people",
  },
  {
    file: "food-seafood-salad-prawns.jpg",
    caption: "Seafood & prawn salad",
    alt: "Fresh seafood salad with grilled prawns",
    category: "food",
  },
  {
    file: "food-crab-prawns-feast.jpg",
    caption: "Crab & prawn feast",
    alt: "Platter of spiced crab and prawns for sharing",
    category: "food",
  },
  {
    file: "place-veranda-day.jpg",
    caption: "Open-air veranda",
    alt: "Shaded veranda dining tables during the day",
    category: "restaurant",
  },
  {
    file: "food-creamy-seafood-soup.jpg",
    caption: "Creamy seafood soup",
    alt: "Bowl of creamy seafood soup topped with herbs",
    category: "food",
  },
  {
    file: "people-couple-dining.jpg",
    caption: "Dinner for two",
    alt: "Couple enjoying drinks and dinner in the dining room",
    category: "people",
  },
  {
    file: "food-seafood-spaghetti.jpg",
    caption: "Seafood spaghetti",
    alt: "Seafood pasta tossed with herbs and parmesan",
    category: "food",
  },
  {
    file: "food-tiger-prawns.jpg",
    caption: "Grilled tiger prawns",
    alt: "Platter of grilled tiger prawns with herbs",
    category: "food",
    cls: "col-span-2 row-span-1 lg:col-span-2",
  },
  {
    file: "place-fairy-lights.jpg",
    caption: "Under the fairy lights",
    alt: "Garden trees lit with warm fairy lights in the evening",
    category: "restaurant",
  },
  {
    file: "food-tuna-steak.jpg",
    caption: "Grilled tuna steak",
    alt: "Seared tuna steak with roasted vegetables and rice",
    category: "food",
  },
  {
    file: "people-guest-garden.jpg",
    caption: "Lunch in the garden",
    alt: "Smiling guest enjoying pasta in the garden",
    category: "people",
  },
  {
    file: "food-prawn-cocktail.jpg",
    caption: "Prawn cocktail",
    alt: "Chilled prawn cocktail served in a glass",
    category: "food",
  },
  {
    file: "food-red-snapper-garlic.jpg",
    caption: "Garlic & herb red snapper",
    alt: "Whole red snapper grilled with garlic and herbs",
    category: "food",
  },
  {
    file: "place-indoor-dining.jpg",
    caption: "Indoor dining room",
    alt: "Brick and white-washed indoor dining room at Nova",
    category: "restaurant",
  },
  {
    file: "food-king-prawns-rice.jpg",
    caption: "King prawns & rice",
    alt: "Grilled king prawns served with fried rice and salad",
    category: "food",
  },
  {
    file: "people-welcome-staff.jpg",
    caption: "Warm hospitality",
    alt: "Friendly staff member welcoming guests at the entrance",
    category: "people",
  },
  {
    file: "food-charred-lobster.jpg",
    caption: "Chargrilled lobster",
    alt: "Whole chargrilled lobster served on a platter",
    category: "food",
  },
  {
    file: "food-squid-salad.jpg",
    caption: "Calamari & vegetable salad",
    alt: "Fresh salad with squid rings, tomatoes and greens",
    category: "food",
  },
  {
    file: "place-garden-train.jpg",
    caption: "Garden by the tracks",
    alt: "Garden seating at Nova as a Sri Lankan train passes by",
    category: "restaurant",
    cls: "col-span-2 row-span-1 lg:col-span-2",
  },
  {
    file: "food-seafood-grill-platter.jpg",
    caption: "Mixed seafood grill",
    alt: "Mixed grill platter with whole fish, prawns and lime",
    category: "food",
  },
  {
    file: "people-guest-curry.jpg",
    caption: "Evening curry dinner",
    alt: "Guest enjoying Sri Lankan curry and rice at dinner",
    category: "people",
  },
  {
    file: "food-whole-grilled-fish.jpg",
    caption: "Grilled fish & rice",
    alt: "Whole grilled fish served with rice and soup",
    category: "food",
  },
  {
    file: "food-crab-platter-steamed.jpg",
    caption: "Crab platter",
    alt: "Platter of whole crabs garnished with herbs",
    category: "food",
  },
  {
    file: "place-bar-interior.jpg",
    caption: "Inside the restaurant",
    alt: "Warm indoor bar and timber dining tables",
    category: "restaurant",
  },
  {
    file: "food-lobster-platter.jpg",
    caption: "Spiced lobster platter",
    alt: "Grilled lobster halves seasoned with herbs",
    category: "food",
  },
  {
    file: "people-veranda-evening.jpg",
    caption: "Evenings on the veranda",
    alt: "Guests and staff on the lit veranda at night",
    category: "people",
  },
  {
    file: "food-pasta-salad-spread.jpg",
    caption: "Pasta & fresh salads",
    alt: "Table spread with seafood pasta and fresh salads",
    category: "food",
  },
  {
    file: "food-catch-display.jpg",
    caption: "Red snapper, lobster & crab",
    alt: "Selection of fresh red snapper, lobster, crab and squid",
    category: "food",
  },
  {
    file: "people-guest-whole-fish.jpg",
    caption: "Whole fish dinner",
    alt: "Guest dining with whole grilled fish and rice",
    category: "people",
  },
  {
    file: "food-fresh-juice.jpg",
    caption: "Fresh tropical juice",
    alt: "Chilled glass of fresh tropical fruit juice",
    category: "food",
  },
  {
    file: "place-facade-night.jpg",
    caption: "Nova by night",
    alt: "The front facade of Nova Seafood Restaurant lit up at night",
    category: "restaurant",
  },
  {
    file: "food-ice-cream-chocolate.jpg",
    caption: "Ice cream dessert",
    alt: "Scoops of ice cream drizzled with chocolate sauce",
    category: "food",
  },
  {
    file: "people-guest-dinner.jpg",
    caption: "Family dinner spread",
    alt: "Guest enjoying a table spread of Sri Lankan dishes",
    category: "people",
  },
  {
    file: "food-grilled-crab.jpg",
    caption: "Grilled whole crab",
    alt: "Whole grilled crab served with dipping sauce",
    category: "food",
  },
  {
    file: "food-new-crab-calamari.jpg",
    caption: "Crab, calamari & prawns",
    alt: "Platter of fresh crab, grilled calamari rings and prawns",
    category: "food",
    cls: "col-span-2 row-span-1 lg:col-span-2",
  },
  {
    file: "people-group-dining.jpg",
    caption: "Evenings with friends",
    alt: "Group of guests and Nova staff in the dining room",
    category: "people",
  },
  {
    file: "food-new-lobster-halves.jpg",
    caption: "Grilled lobster halves",
    alt: "Chargrilled lobster halves with herbs and lime",
    category: "food",
  },
  {
    file: "people-train-garden.jpg",
    caption: "Train passing the garden",
    alt: "Guests in the Nova garden as the Bentota train passes by",
    category: "people",
    cls: "col-span-2 row-span-1 lg:col-span-2",
  },
  {
    file: "food-new-catch-platter.jpg",
    caption: "Crab, lobster & snapper",
    alt: "Fresh whole crab, lobster and red snapper ready to grill",
    category: "food",
  },
  {
    file: "people-couple-candlelight.jpg",
    caption: "Candlelit dinner",
    alt: "Couple enjoying a candlelit seafood dinner",
    category: "people",
  },
  {
    file: "food-new-prawn-feast.jpg",
    caption: "King prawn feast",
    alt: "Table spread with grilled king prawns and sides",
    category: "food",
  },
  {
    file: "place-new-garden-night.jpg",
    caption: "Garden lights at night",
    alt: "Nova Seafood Restaurant and garden illuminated at night",
    category: "restaurant",
    cls: "col-span-2 row-span-1 lg:col-span-2",
  },
  {
    file: "food-new-butterflied-lobster.jpg",
    caption: "Butterflied lobster",
    alt: "Fresh butterflied lobster ready for the grill",
    category: "food",
  },
  {
    file: "people-family-veranda.jpg",
    caption: "Family lunch on the veranda",
    alt: "Family dining together on the shaded veranda",
    category: "people",
  },
  {
    file: "food-new-spiced-prawns.jpg",
    caption: "Spiced grilled prawns",
    alt: "Platter of spiced grilled prawns",
    category: "food",
  },
  {
    file: "people-couple-evening.jpg",
    caption: "Evening table for two",
    alt: "Couple dining at an evening table",
    category: "people",
  },
  {
    file: "food-new-tuna-steak.jpg",
    caption: "Seared tuna steak",
    alt: "Grilled tuna steak with roasted vegetables",
    category: "food",
  },
  {
    file: "people-group-dinner.jpg",
    caption: "Group dinner",
    alt: "Friends sharing a seafood dinner indoors",
    category: "people",
  },
  {
    file: "food-new-seafood-platter.jpg",
    caption: "Mixed seafood grill",
    alt: "Grilled seafood platter with calamari, prawns and fish",
    category: "food",
  },
  {
    file: "people-friends-candlelight.jpg",
    caption: "Night on the terrace",
    alt: "Guests enjoying drinks and dinner by candlelight",
    category: "people",
  },
  {
    file: "food-new-fish-spread.jpg",
    caption: "Whole fish dinner spread",
    alt: "Whole grilled fish served with rice and side dishes",
    category: "food",
  },
  {
    file: "people-couple-drinks.jpg",
    caption: "Drinks on the terrace",
    alt: "Couple enjoying drinks and seafood on the terrace",
    category: "people",
  },
  {
    file: "food-new-fresh-prawns.jpg",
    caption: "Fresh jumbo prawns",
    alt: "Fresh jumbo prawns on a plate",
    category: "food",
  },
  {
    file: "people-guests-smiling.jpg",
    caption: "Happy guests",
    alt: "Smiling guests at Nova",
    category: "people",
  },
  {
    file: "food-new-grilled-prawns.jpg",
    caption: "Prawns off the grill",
    alt: "Grilled prawns garnished with herbs",
    category: "food",
  },
  {
    file: "people-couple-indoors.jpg",
    caption: "Indoor dining",
    alt: "Couple enjoying a seafood meal indoors",
    category: "people",
  },
  {
    file: "food-new-tiger-prawns.jpg",
    caption: "Chargrilled tiger prawns",
    alt: "Platter of chargrilled tiger prawns",
    category: "food",
  },
  {
    file: "people-window-table.jpg",
    caption: "By the window",
    alt: "Guests seated by the open veranda windows",
    category: "people",
  },
  {
    file: "people-seafood-spread.jpg",
    caption: "Sharing a seafood feast",
    alt: "Guests sharing a seafood spread on the veranda",
    category: "people",
  },
  {
    file: "people-guest-entrance.jpg",
    caption: "Warm welcome",
    alt: "Guest and staff member at Nova",
    category: "people",
  },
  {
    file: "people-guests-entrance-2.jpg",
    caption: "Nova hospitality",
    alt: "Guests with the Nova team",
    category: "people",
  },
  {
    file: "people-group-staff.jpg",
    caption: "Guests & crew",
    alt: "Group of guests with the Nova team",
    category: "people",
  },
  {
    file: "people-team-garden.jpg",
    caption: "The Nova team",
    alt: "Nova team members relaxing in the garden",
    category: "people",
  },
  {
    file: "people-garden-dusk.jpg",
    caption: "Dusk in the garden",
    alt: "Guests in the garden at dusk",
    category: "people",
  },
  {
    file: "people-veranda-guests.jpg",
    caption: "Sunny afternoon at Nova",
    alt: "Guests smiling on the garden veranda",
    category: "people",
  },
];

export const galleryItems: GalleryItem[] = entries.map((entry) => ({
  ...entry,
  src: resolveImage(entry.file),
}));
