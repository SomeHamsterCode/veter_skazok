export interface Painting {
  id: number;
  title: string;
  year: number;
  medium: string;
  size: string;
  price: number;
  available: boolean;
  description: string;
  image?: string;
}

// Photos are discovered automatically: put 01.jpg … 40.jpg into src/assets/paintings
const modules = import.meta.glob("../assets/paintings/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const images: Record<number, string> = {};
for (const [path, url] of Object.entries(modules)) {
  const match = path.match(/\/(\d+)\.[a-z]+$/i);
  if (match) images[parseInt(match[1], 10)] = url;
}

const titles = [
  "Violet Hour", "Quiet Lavender", "Midnight Bloom", "Echoes of Amethyst",
  "Slow Tide", "Soft Thunder", "The Lilac Room", "Dream Cartography",
  "Orchid Light", "Afterglow", "Whispering Fields", "Purple Rain Study",
  "Lunar Garden", "Silk & Smoke", "Velvet Horizon", "Winter Iris",
  "Breath of Dusk", "Paper Moon", "Ultraviolet Memory", "Salt and Heather",
  "Morning Aubergine", "Drifting Petals", "Still Water No. 3", "Opal Sky",
  "Wisteria Dance", "The Long Evening", "Fragment of Joy", "Blue Mauve",
  "Garden at Night", "Cloud Atlas", "Ink & Violet", "Hidden Season",
  "Plum Blossom", "Glass Meadow", "Twilight Chorus", "Heliotrope",
  "Open Window", "Silent Aria", "Moth to Light", "Last Light of June",
];

const mediums = [
  "Oil on canvas", "Acrylic on canvas", "Oil on linen",
  "Mixed media on canvas", "Oil on wood panel",
];
const sizes = [
  "40 × 40 cm", "50 × 50 cm", "60 × 80 cm", "70 × 70 cm",
  "80 × 100 cm", "50 × 70 cm", "90 × 90 cm", "100 × 120 cm",
];

export const paintings: Painting[] = titles.map((title, i) => {
  const id = i + 1;
  return {
    id,
    title,
    year: 2020 + (i % 6),
    medium: mediums[i % mediums.length],
    size: sizes[(i * 3) % sizes.length],
    price: 450 + ((i * 137) % 20) * 80,
    available: i % 7 !== 3,
    description:
      "Replace this text with the story behind the painting — what inspired it, " +
      "the colours and techniques you used, and the mood it brings to a room. " +
      "Every original is signed on the front and comes with a certificate of authenticity.",
    image: images[id],
  };
});

export const pad = (n: number) => String(n).padStart(2, "0");
