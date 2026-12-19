import fs from "fs";
import path from "path";

const contentPath = path.resolve("src/data/contentData.ts");
let content = fs.readFileSync(contentPath, "utf-8");

// Note: in contentData.ts, `slug` appears BEFORE `title` and `excerpt`? Let's check!
// Earlier `optimize_ctr_titles.mjs` failed because `title` appeared BEFORE `slug` or `slug` wasn't matched.
// Let's match by finding `slug: "..."` and looking within +-600 chars around it!
const targets = [
  {
    slug: "small-balcony-ideas",
    title: "Small Balcony Ideas (2026): 17 Cozy, Rental-Friendly Layouts & Seating",
    excerpt: "Transform a tiny apartment balcony without drilling. Discover fold-down bistro sets, privacy screens, weatherproof rugs, and vertical planter layouts that fit 3x6 ft spaces."
  },
  {
    slug: "studio-apartment-layout-ideas",
    title: "Studio Apartment Layout Ideas: 9 Smart Floor Plans & Room Zoning Tricks",
    excerpt: "Separate your bed, desk, and living area in a small studio without blocking natural light. Includes exact walkway clearances and open-shelving divider layouts."
  },
  {
    slug: "narrow-living-room-layout-ideas-with-tv-and-dining",
    title: "Long Narrow Living Room Layout with TV & Dining (Exact Spacing Guide)",
    excerpt: "Fix awkward bowling-alley living rooms. See proven furniture placements for a sofa, TV console, and compact dining table while keeping a clear 30-inch walkway."
  },
  {
    slug: "best-under-bed-storage-boxes-and-organizers",
    title: "Best Under Bed Storage Containers & Slim Rolling Boxes (2026 Tested)",
    excerpt: "Compare low-profile under-bed storage boxes (4 to 7 inches tall), zippered fabric bags, and rolling drawers that slide cleanly under tight bed frames."
  }
];

for (const t of targets) {
  const slugStr = `slug: "${t.slug}"`;
  const idx = content.indexOf(slugStr);
  if (idx === -1) {
    console.error("Not found:", t.slug);
    continue;
  }
  const start = Math.max(0, idx - 500);
  const end = Math.min(content.length, idx + 800);
  let windowText = content.slice(start, end);

  const titleReplaced = windowText.replace(/title:\s*"[^"]*"/, `title: "${t.title}"`);
  const excerptReplaced = titleReplaced.replace(/excerpt:\s*"[^"]*"/, `excerpt: "${t.excerpt}"`);

  content = content.slice(0, start) + excerptReplaced + content.slice(end);
  console.log("Updated:", t.slug);
}

fs.writeFileSync(contentPath, content, "utf-8");
