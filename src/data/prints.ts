import { FineArtPrint } from "../types";

export const CATALOG_PRINTS: FineArtPrint[] = [
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `print-black-leopard-${i + 1}`,
    title: `Monochrome Shadow ${i + 1}`,
    species: "Melanistic Leopard (Panthera pardus)",
    location: "Kabini Forest, Karnataka, India",
    basePrice: 120000,
    imageUrl: `/images/black-leopard-${i + 1}.png`,
    description: "An archival-grade masterpiece capturing the intense, emerald-green gaze of a rare black leopard.",
    story: "A fleeting moment of pure alignment in the shadows.",
    editionLimit: 12,
    year: "2025"
  })),
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `print-tiger-${i + 1}`,
    title: `Sovereign of the Jungle ${i + 1}`,
    species: "Royal Bengal Tiger (Panthera tigris)",
    location: "Nagarhole National Park, Karnataka, India",
    basePrice: 135000,
    imageUrl: `/images/tiger-${i + 1}.png`,
    description: "A breathtaking portrait isolating a dominant tiger in the dawn weeds.",
    story: "Stepped with incredible symmetrical rhythm into the first beam of morning light.",
    editionLimit: 15,
    year: "2025"
  })),
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `print-leopard-${i + 1}`,
    title: `Spotted Majesty ${i + 1}`,
    species: "Leopard (Panthera pardus)",
    location: "Bandipur National Park, Karnataka, India",
    basePrice: 115000,
    imageUrl: `/images/leopard-${i + 1}.png`,
    description: "A detailed exposure of a leopard stationed on sharp, high-altitude cliffs.",
    story: "Capturing the stealthy grace of one of nature's finest predators.",
    editionLimit: 20,
    year: "2025"
  })),
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `print-elephant-${i + 1}`,
    title: `River Guardian ${i + 1}`,
    species: "Asian Elephant (Elephas maximus)",
    location: "Corbett National Park, Uttarakhand, India",
    basePrice: 100000,
    imageUrl: `/images/elephant-${i + 1}.png`,
    description: "A massive, powerful Indian tusker confidently stepping through misty waters.",
    story: "A prehistoric giant walking soundlessly out of the tall grass.",
    editionLimit: 20,
    year: "2025"
  })),
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `print-bird-${i + 1}`,
    title: `Aerial Predator ${i + 1}`,
    species: "Diverse Avian Species",
    location: "Ranganathittu, Karnataka, India",
    basePrice: 80000,
    imageUrl: `/images/bird-${i + 1}.png`,
    description: "Laser-sharp focus of an aerial predator in action.",
    story: "Capturing crystalline feather detail and dynamic movement.",
    editionLimit: 30,
    year: "2025"
  }))
];

export const SIZES = [
  { id: "small", name: "SMALL", dimensions: "18\" × 12\"", priceModifier: 0, desc: "Intimate study corners" },
  { id: "medium", name: "MEDIUM", dimensions: "36\" × 24\"", priceModifier: 40000, desc: "Standard exhibition core" },
  { id: "large", name: "LARGE", dimensions: "44\" × 30\"", priceModifier: 100000, desc: "Elite statement signature" },
  { id: "giant", name: "GIANT", dimensions: "60\" × 40\"", priceModifier: 160000, desc: "Immersive collector centerpiece" }
];

export const FRAMES = [
  { id: "unframed", name: "PRINT ONLY", priceModifier: 0, desc: "Shipped rolled in protective museum archive tube." },
  { id: "black", name: "DARK SHADOWBOX PROFILE", priceModifier: 29000, desc: "Charcoal timber moldings with thick mount cover." },
  { id: "wood", name: "ARTISAN WALNUT FRAME", priceModifier: 37500, desc: "Pure American Walnut contour rubbed with beeswax." }
];

export const MATERIALS = [
  { id: "cotton-rag", name: "ARCHIVAL PAPER", desc: "100% thick acid-free German Hahnemühle paper, signed by Yashas." },
  { id: "canvas", name: "FINE ART CANVAS", desc: "Textured heavyweight canvas stretched on kiln-dried timber frames." },
  { id: "acrylic", name: "HD ACRYLIC GLASS", desc: "Digital print mounted beneath state-of-the-art optical gallery class coating." }
];
