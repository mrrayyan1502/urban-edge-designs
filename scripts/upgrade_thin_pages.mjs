import fs from "fs";
import path from "path";

const contentPath = path.resolve("src/data/contentData.ts");
let content = fs.readFileSync(contentPath, "utf-8");

const categoryGuides = {
  "living-room": {
    editorialGuide: {
      heading: "Small Living Room Space-Planning & Layout Guide",
      paragraphs: [
        "Designing a compact living room requires balancing seating comfort with unobstructed circulation. In apartments under 700 square feet, oversized rolled-arm sofas and bulky coffee tables quickly consume visual breathing room. Instead, prioritize apartment-scale seating between 72 and 82 inches wide with slim track arms and exposed legs raised 5 to 6 inches off the floor.",
        "Traffic flow is the single most important factor in a small living room. Maintain a minimum 30-inch primary walkway from the entry door through the seating zone, and leave 14 to 18 inches between the front edge of your sofa and the coffee table so guests can sit comfortably without bumping their knees.",
        "Lighting and vertical proportion also shape how spacious a room feels. Layering three light sources—an overhead ambient fixture, a corner floor lamp, and a warm table lamp—eliminates dark corners that make walls feel closer. Hang curtain rods 4 to 6 inches above the window frame and extend them 6 inches past each side to draw the eye upward."
      ],
      keyRules: [
        "Primary walkway clearance: 30 to 36 inches minimum.",
        "Sofa-to-coffee-table gap: 14 to 18 inches.",
        "Ideal area rug sizing: Front legs of all seating resting on the rug (typically 5x8 ft or 8x10 ft).",
        "TV viewing distance: 1.5x to 2.5x the diagonal screen size."
      ]
    },
    faqs: [
      {
        question: "What is the best sofa size for a small living room?",
        answer: "An apartment-size sofa between 72 and 80 inches wide with slim arms and a depth of 32 to 35 inches fits most compact living rooms without blocking walkways."
      },
      {
        question: "Should a small living room have a sectional or a standard sofa?",
        answer: "A standard 3-seat sofa paired with a lightweight accent chair offers more flexible traffic flow than a bulky sectional, unless you choose a compact reversible-chaise sectional under 84 inches wide."
      },
      {
        question: "How do you make a narrow living room look wider?",
        answer: "Place a low-profile sofa along the longest wall, use a round or oval coffee table to soften tight corners, and anchor the seating with a light-toned area rug."
      }
    ]
  },
  "bedroom": {
    editorialGuide: {
      heading: "Compact Bedroom Layout, Bed Sizing & Storage Strategy",
      paragraphs: [
        "A small bedroom must support restful sleep while absorbing daily clothing and linen storage. The biggest layout mistake in 9x10 or 10x10-foot bedrooms is choosing a king-size bed that leaves less than 18 inches along the sides. A standard queen bed (60x80 inches) or full bed (54x75 inches) preserves comfortable movement and allows space for functional nightstands.",
        "When floor space is tight, build storage upward and underneath. Platform beds with hydraulic lift mechanisms or deep rolling drawers replace bulky dressers, freeing up 12 to 15 square feet of floor area. Wall-mounted floating nightstands and swing-arm sconces keep the perimeter clean and make vacuuming effortless.",
        "To keep a compact bedroom calm rather than cluttered, limit visible surfaces to two or three intentional items and choose breathable, matte textiles in warm neutrals, soft sage, or muted terracotta."
      ],
      keyRules: [
        "Side-of-bed walkway clearance: 24 inches minimum (30 inches preferred).",
        "Closet door swing clearance: 30 to 36 inches, or use sliding/bifold doors.",
        "Nightstand height: Within 2 inches of the top of your mattress.",
        "Under-bed clearance for rolling bins: At least 7 to 10 inches."
      ]
    },
    faqs: [
      {
        question: "Can a queen bed fit in a 10x10 bedroom?",
        answer: "Yes. A queen bed (60x80 inches) centered on a 10-foot wall leaves 30 inches on each side for nightstands and walking, and 40 inches at the foot of the bed."
      },
      {
        question: "What is the best storage solution for a bedroom with no closet?",
        answer: "Combine a hydraulic lift-up storage bed for folded clothes and linens with a narrow freestanding wardrobe or wall-mounted garment rail."
      },
      {
        question: "How can I fit a desk in a small bedroom?",
        answer: "Use a narrow 16-to-20-inch-deep writing desk at the foot of the bed or in a window alcove, paired with an armless chair that tucks completely underneath."
      }
    ]
  },
  "kitchen": {
    editorialGuide: {
      heading: "Small Kitchen Workflow, Countertop & Pantry Optimization",
      paragraphs: [
        "In compact galley, L-shaped, and studio kitchens, every inch of counter and cabinet depth directly affects daily cooking efficiency. The classic kitchen work triangle—connecting the sink, stove, and refrigerator—still applies in small spaces, but minimizing wasted cabinet corners and vertical dead zones is equally critical.",
        "Clear your primary prep counter by moving frequently used utensils, spices, and cutting boards onto wall-mounted magnetic strips, pegboards, or narrow under-shelf baskets. Inside base cabinets, pull-out wire organizers and tiered lazy Susans prevent items from disappearing into deep back corners.",
        "For kitchens lacking built-in islands, a narrow rolling butcher-block cart (16 to 20 inches deep) provides extra prep surface when needed and tucks neatly against an empty wall afterward."
      ],
      keyRules: [
        "Galley kitchen aisle width: 36 to 42 inches minimum between opposing counters.",
        "Upper cabinet height above counter: 18 inches standard clearance.",
        "Primary prep zone: At least 24 to 36 inches of uninterrupted counter next to the sink.",
        "Under-cabinet task lighting: 3000K warm-white LED strips to eliminate shadows."
      ]
    },
    faqs: [
      {
        question: "How wide should a galley kitchen aisle be?",
        answer: "A single-cook galley kitchen works comfortably with 36 inches between counters, while 42 inches is ideal if two people cook together or if appliance doors open opposite each other."
      },
      {
        question: "What is the best way to organize deep kitchen cabinets?",
        answer: "Install pull-out drawer inserts or use clear front-labeled bins so you can slide items out rather than reaching blindly into the back."
      },
      {
        question: "Are open shelves good for small kitchens?",
        answer: "One or two open shelves can make a cramped kitchen feel airier, provided you limit them to everyday dishes and glassware that turn over regularly."
      }
    ]
  },
  "bathroom": {
    editorialGuide: {
      heading: "Small Bathroom Storage, Vanity Sizing & Lighting Principles",
      paragraphs: [
        "Compact bathrooms—often 5x8 feet or smaller—demand smart fixture proportions and moisture-resistant vertical storage. Swapping a bulky 30-inch box vanity for an 18-to-24-inch wall-mounted floating vanity immediately opens up floor sightlines and makes a narrow bathroom feel noticeably larger.",
        "Because humidity is constant, prioritize rust-proof materials such as powder-coated aluminum, stainless steel, and sealed teak. Over-the-toilet étagères, recessed medicine cabinets, and adhesive-backed shower caddies add substantial storage without drilling into rental tile.",
        "Good vanity lighting is essential in windowless bathrooms. Pair an overhead damp-rated fixture with vertical sconces flanking the mirror at eye level (roughly 60 to 65 inches from the floor) to eliminate harsh under-eye shadows."
      ],
      keyRules: [
        "Toilet front clearance: At least 21 inches (24 inches preferred) to the opposite wall or vanity.",
        "Shower entry width: 24 inches minimum clear opening.",
        "Vanity depth for tight walkways: 16 to 18 inches narrow-profile.",
        "Towel hook placement: 48 inches from the floor near the shower exit."
      ]
    },
    faqs: [
      {
        question: "How can I add storage to a tiny rental bathroom without drilling?",
        answer: "Use a tension-rod shower caddy, an over-the-toilet freestanding shelf, over-the-door towel racks, and stackable under-sink pull-out drawers."
      },
      {
        question: "What color makes a small bathroom look bigger?",
        answer: "Warm whites, soft greige, and pale sage green reflect light evenly; pairing light walls with large-format tiles minimizes grout lines and visual clutter."
      },
      {
        question: "Is a pedestal sink or a vanity better for a small bathroom?",
        answer: "A narrow 18-inch floating vanity with drawers is usually better than a pedestal sink because it hides toiletries while still keeping the floor visible underneath."
      }
    ]
  },
  "small-apartments": {
    editorialGuide: {
      heading: "Studio & Small Apartment Zoning, Multi-Use Furniture & Flow",
      paragraphs: [
        "Living well in a studio or one-bedroom urban apartment comes down to clear zoning: separating sleep, work, dining, and lounging without building heavy walls that block natural light. Open-back bookcases, sheer ceiling-mounted curtains, and area rugs create distinct psychological boundaries while keeping daylight flowing from window to entry.",
        "Multi-functional furniture earns its footprint twice. Look for drop-leaf dining tables that seat four when opened and fold down to a 10-inch console, storage ottomans that serve as both footrests and blanket chests, and sleeper sofas with kiln-dried hardwood frames for daily durability.",
        "Finally, maintain a cohesive color palette of three to four repeating tones across the entire apartment. When every zone shares the same wood tone and accent metal, the eye reads the apartment as one unified, generous space."
      ],
      keyRules: [
        "Main apartment circulation path: 30 to 36 inches unobstructed.",
        "Zone dividers: Keep open-back shelving under 60 inches tall near windows.",
        "Drop-leaf dining clearance: 36 inches from table edge to wall for chair pull-out.",
        "Wall-mounted entry hooks: 60 to 66 inches high for coats and bags."
      ]
    },
    faqs: [
      {
        question: "How do you divide a studio apartment without blocking light?",
        answer: "Use an open-back cube bookcase, a slatted wood screen, or a sheer linen curtain on a ceiling track so daylight passes through while still defining the sleeping zone."
      },
      {
        question: "What furniture is essential for a 450-square-foot apartment?",
        answer: "A compact 72-inch sofa, a drop-leaf dining table, a storage bed, a slim console or desk, and vertical shelving."
      },
      {
        question: "How do you keep a studio apartment from looking messy?",
        answer: "Assign every category a closed home—baskets, under-bed bins, and ottomans—and make the bed every morning since it anchors the entire room."
      }
    ]
  },
  "storage": {
    editorialGuide: {
      heading: "Vertical & Hidden Storage Systems for Compact Homes",
      paragraphs: [
        "Effective small-space storage is not about buying more plastic bins—it is about capturing unused architectural volume. In most apartments, the top 24 inches above closet rods, the space behind doors, and the 8 to 12 inches beneath beds and sofas sit completely empty.",
        "Start by auditing what you access daily versus seasonally. Daily items belong at waist-to-eye level in open-front baskets or pull-out drawers, while seasonal coats, luggage, and extra bedding belong in labeled vacuum bags or lidded under-bed boxes.",
        "Whenever possible, choose closed, uniform storage containers (such as woven seagrass baskets or matte fabric cubes) rather than mismatched clear tubs in living areas. Visual uniformity instantly calms a room even when shelves are full."
      ],
      keyRules: [
        "Closet double-hang rod heights: 40 inches (lower) and 80 inches (upper).",
        "Over-the-door organizer clearance: Check that the door closes cleanly with 1/8-inch top gap.",
        "Under-bed bin height: Measure bed frame rail clearance minus 1 inch.",
        "Wall shelf anchor capacity: Always use drywall anchors or studs for loads over 15 lbs."
      ]
    },
    faqs: [
      {
        question: "What is the best way to double closet space in a small apartment?",
        answer: "Add a hanging double-rod extender for shirts and pants, swap thick wooden hangers for slim velvet hangers, and place labeled bins on the top shelf."
      },
      {
        question: "Are vacuum storage bags safe for all clothes?",
        answer: "They are great for synthetics, cotton, and bedding, but avoid vacuum-sealing natural down, wool coats, or leather, which need airflow to retain loft."
      },
      {
        question: "How do I hide clutter in a living room without a coat closet?",
        answer: "Use a slim entry bench with lift-up storage, a storage ottoman, and a tall freestanding cabinet with solid doors."
      }
    ]
  },
  "decor": {
    editorialGuide: {
      heading: "Small-Space Decor, Scale, Lighting & Visual Balance",
      paragraphs: [
        "Decorating a small home is an exercise in restraint and proportion. Too many tiny knick-knacks create visual noise that makes a room feel cramped, whereas a few medium-to-large statement pieces—such as one 24x36-inch framed print or a sculptural ceramic vase—anchor the eye and make walls feel taller.",
        "Mirrors are a classic small-space tool, but placement matters: hang a mirror perpendicular to or directly across from a window to bounce natural daylight deeper into the room, rather than facing a cluttered shelf.",
        "Texture replaces clutter in minimalist and Japandi interiors. Combining boucle or linen cushions, warm oak wood, matte black metal, and a single indoor plant adds warmth and depth without taking up extra floor space."
      ],
      keyRules: [
        "Artwork height: Center at 57 to 60 inches from the floor.",
        "Art width over sofa: Roughly 2/3 the width of the sofa.",
        "Curtain rod placement: 4 to 6 inches above window trim, floor-kissing length.",
        "Rule of thirds: Group shelf decor in odd numbers (3s) with varying heights."
      ]
    },
    faqs: [
      {
        question: "Do dark walls make a small room look smaller?",
        answer: "Not always—a deep moody color can blur room corners in a cozy bedroom or powder room, though warm whites and light neutrals remain safest for maximizing daylight."
      },
      {
        question: "How many throw pillows should go on a small sofa?",
        answer: "Two to three pillows in varied textures (such as a 20-inch linen square and a 12x20-inch lumbar) give comfort without crowding seating space."
      },
      {
        question: "What is the easiest rental-friendly way to upgrade blank walls?",
        answer: "Use Command picture-hanging strips for lightweight frames, lean large art on a picture ledge, or apply removable peel-and-stick wallpaper on one accent wall."
      }
    ]
  }
};

// Inject into CATEGORIES in contentData.ts
for (const [slug, data] of Object.entries(categoryGuides)) {
  const marker = `slug: "${slug}",`;
  const idx = content.indexOf(marker);
  if (idx === -1) {
    console.error("Could not find category slug:", slug);
    continue;
  }
  if (content.slice(idx, idx + 1200).includes("editorialGuide:")) {
    console.log("Already has editorialGuide:", slug);
    continue;
  }
  const insertStr = `\n    editorialGuide: ${JSON.stringify(data.editorialGuide, null, 6).replace(/\n/g, "\n    ")},\n    faqs: ${JSON.stringify(data.faqs, null, 6).replace(/\n/g, "\n    ")},`;
  content = content.slice(0, idx + marker.length) + insertStr + content.slice(idx + marker.length);
  console.log("Updated category:", slug);
}

const roomBreakdowns = {
  "warm-minimalist-living-room": {
    heading: "Design Breakdown: Achieving Warm Minimalism in Under 200 Sq Ft",
    paragraphs: [
      "Warm minimalism succeeds in compact living rooms because it removes visual clutter while keeping the space inviting through tactile materials. Instead of stark white walls and cold chrome, this look pairs creamy off-white upholstery with warm oak, travertine, and brushed brass accents.",
      "The centerpiece is a 76-inch raised-leg sofa. Raising the frame 6 inches off the floor allows the woven jute-blend rug to remain visible underneath, tricking the eye into reading the floor plane as wider than it actually is. A 32-inch round coffee table eliminates sharp corners along the main walkway.",
      "For lighting, a slender arched floor lamp reaches over the corner of the sofa without needing a side table, while linen-shaded wall sconces free up surface area. Keep wall art to one oversized framed abstract print centered at 58 inches."
    ]
  },
  "modern-small-bedroom": {
    heading: "Design Breakdown: Maximizing Calm & Storage in a 10x10 Bedroom",
    paragraphs: [
      "In a 10x10-foot bedroom, the bed occupies nearly 35% of the floor area, so every surrounding piece must be slim and purposeful. This lookbook centers on a low-profile upholstered queen platform bed with hidden under-bed drawers, eliminating the need for a bulky 6-drawer chest.",
      "Floating oak nightstands mounted 24 inches off the floor keep the perimeter open and make the room feel wider. Pair them with plug-in brass wall sconces so the entire nightstand surface remains free for a book and water glass.",
      "Layering breathable stonewashed cotton bedding in warm sand and charcoal adds depth without visual noise. A full-length leaning mirror opposite the window doubles natural daylight."
    ]
  },
  "japandi-living-room": {
    heading: "Design Breakdown: Balancing Japanese Serenity & Scandinavian Function",
    paragraphs: [
      "Japandi style is naturally suited to small urban apartments because both Japanese and Scandinavian design traditions prioritize craftsmanship, low-profile silhouettes, and uncluttered negative space.",
      "Here, a low-slung linen sofa sits opposite a slatted ash-wood media console that hides cables and routers behind breathable doors. The low visual horizon line makes standard 8-foot apartment ceilings feel noticeably higher.",
      "Natural textures—boucle cushions, a paper-lantern pendant light, and a single sculptural olive tree in a matte ceramic planter—bring organic warmth without overwhelming the compact footprint."
    ]
  }
};

for (const [slug, breakdown] of Object.entries(roomBreakdowns)) {
  const marker = `slug: "${slug}",`;
  const idx = content.indexOf(marker);
  if (idx === -1) {
    console.error("Could not find room slug:", slug);
    continue;
  }
  if (content.slice(idx, idx + 1200).includes("designBreakdown:")) {
    console.log("Already has designBreakdown:", slug);
    continue;
  }
  const insertStr = `\n    designBreakdown: ${JSON.stringify(breakdown, null, 6).replace(/\n/g, "\n    ")},`;
  content = content.slice(0, idx + marker.length) + insertStr + content.slice(idx + marker.length);
  console.log("Updated room:", slug);
}

fs.writeFileSync(contentPath, content, "utf-8");
console.log("Saved contentData.ts");
