// Pure furniture-fit calculation logic. Internal unit: millimetres.
// No React, no DOM — unit-testable and shared by the standalone tool page
// and the embedded calculator on the dimensions guide.

export type FitMode = "living" | "bedroom" | "dining" | "kitchen" | "hallway";
export type Unit = "cm" | "m" | "in" | "ftin";

export interface FieldDef {
  key: string;
  label: string;
  minMm: number;
  maxMm: number;
  defaultMm: number;
  sliderMinCm: number;
  sliderMaxCm: number;
  allowZero?: boolean;
}

export const MODE_FIELDS: Record<FitMode, FieldDef[]> = {
  living: [
    { key: "room", label: "Room width (sofa wall to TV wall)", minMm: 1500, maxMm: 15000, defaultMm: 3400, sliderMinCm: 200, sliderMaxCm: 600 },
    { key: "sofa", label: "Sofa depth", minMm: 400, maxMm: 2000, defaultMm: 900, sliderMinCm: 60, sliderMaxCm: 130 },
    { key: "gap1", label: "Gap: sofa to coffee table", minMm: 0, maxMm: 2000, defaultMm: 400, sliderMinCm: 0, sliderMaxCm: 80, allowZero: true },
    { key: "table", label: "Coffee table depth", minMm: 200, maxMm: 1500, defaultMm: 550, sliderMinCm: 30, sliderMaxCm: 90 },
    { key: "gap2", label: "Gap: coffee table to TV console", minMm: 0, maxMm: 2000, defaultMm: 400, sliderMinCm: 0, sliderMaxCm: 80, allowZero: true },
    { key: "console", label: "TV console depth", minMm: 150, maxMm: 1000, defaultMm: 380, sliderMinCm: 20, sliderMaxCm: 60 },
  ],
  bedroom: [
    { key: "room", label: "Room width (bed + wardrobe wall)", minMm: 1500, maxMm: 15000, defaultMm: 2900, sliderMinCm: 180, sliderMaxCm: 500 },
    { key: "bed", label: "Bed width", minMm: 600, maxMm: 2200, defaultMm: 1350, sliderMinCm: 75, sliderMaxCm: 200 },
    { key: "wardrobe", label: "Wardrobe depth", minMm: 200, maxMm: 1200, defaultMm: 600, sliderMinCm: 35, sliderMaxCm: 80 },
  ],
  dining: [
    { key: "room", label: "Room width (across the table)", minMm: 1500, maxMm: 15000, defaultMm: 2800, sliderMinCm: 180, sliderMaxCm: 500 },
    { key: "table", label: "Dining table width", minMm: 400, maxMm: 2000, defaultMm: 900, sliderMinCm: 60, sliderMaxCm: 120 },
  ],
  kitchen: [
    { key: "room", label: "Kitchen width (wall to wall)", minMm: 1200, maxMm: 15000, defaultMm: 2250, sliderMinCm: 150, sliderMaxCm: 400 },
    { key: "left", label: "Left counter depth", minMm: 300, maxMm: 1200, defaultMm: 600, sliderMinCm: 40, sliderMaxCm: 80 },
    { key: "right", label: "Right counter depth", minMm: 300, maxMm: 1200, defaultMm: 600, sliderMinCm: 40, sliderMaxCm: 80 },
  ],
  hallway: [
    { key: "room", label: "Hallway width", minMm: 600, maxMm: 6000, defaultMm: 1000, sliderMinCm: 70, sliderMaxCm: 200 },
    { key: "cabinet", label: "Shoe cabinet / console depth", minMm: 80, maxMm: 800, defaultMm: 250, sliderMinCm: 10, sliderMaxCm: 45 },
  ],
};

export type VerdictBand = "comfortable" | "tight" | "tootight" | "nofit";

export interface FitResult {
  leftoverMm: number;
  verdict: VerdictBand;
  verdictLabel: string;
  detail: string;
  solver: string[];
  segments: { label: string; mm: number }[];
  leftoverLabel: string;
}

export function cm(mm: number): string {
  const v = mm / 10;
  return `${Number.isInteger(v) ? v : v.toFixed(1)}cm`;
}

export function formatMm(mm: number, unit: Unit): string {
  if (unit === "cm") return cm(mm);
  if (unit === "m") return `${(mm / 1000).toFixed(2)}m`;
  if (unit === "in") return `${(mm / 25.4).toFixed(1)}in`;
  const totalIn = mm / 25.4;
  const ft = Math.floor(totalIn / 12);
  const inch = totalIn - ft * 12;
  return `${ft}'${inch.toFixed(1)}"`;
}

/** Parse user text in the selected unit into mm. Returns null if invalid. */
export function parseToMm(raw: string, unit: Unit): number | null {
  const s = raw.trim().replace(",", ".").replace(/(cm|mm|m|in|inches|")$/i, "").trim();
  if (!s) return null;
  if (unit === "ftin" && s.includes("'")) {
    const [f, i] = s.split("'");
    const ft = parseFloat(f);
    const inch = i ? parseFloat(i.replace('"', "")) : 0;
    if (!isFinite(ft) || !isFinite(inch)) return null;
    return Math.round((ft * 12 + inch) * 25.4);
  }
  const match = s.match(/-?\d+(\.\d+)?/);
  if (!match) return null;
  const v = parseFloat(match[0]);
  if (!isFinite(v)) return null;
  if (unit === "cm") return Math.round(v * 10);
  if (unit === "m") return Math.round(v * 1000);
  return Math.round(v * 25.4); // in, and ftin plain number = inches
}

export function displayValue(mm: number, unit: Unit): string {
  if (unit === "cm") return String(Math.round((mm / 10) * 10) / 10);
  if (unit === "m") return (mm / 1000).toFixed(2);
  if (unit === "in") return (mm / 25.4).toFixed(1);
  const totalIn = mm / 25.4;
  const ft = Math.floor(totalIn / 12);
  return `${ft}'${(totalIn - ft * 12).toFixed(1)}`;
}

export function validateField(field: FieldDef, mm: number): string | null {
  if (!isFinite(mm)) return "Enter a number, e.g. 90";
  if (mm < 0 || (mm === 0 && !field.allowZero)) return "Size must be more than 0";
  if (mm < field.minMm) return `That looks too small — minimum ${cm(field.minMm)}`;
  if (mm > field.maxMm) return `That looks too big — check the unit (3.4m = 340cm)`;
  return null;
}

function band(leftover: number, comfortable: number, tight: number): VerdictBand {
  if (leftover < 0) return "nofit";
  if (leftover >= comfortable) return "comfortable";
  if (leftover >= tight) return "tight";
  return "tootight";
}

const LABELS: Record<VerdictBand, string> = {
  comfortable: "Comfortable",
  tight: "Tight but workable",
  tootight: "Too tight",
  nofit: "Doesn't fit",
};

export function computeFit(mode: FitMode, v: Record<string, number>, opts?: { hinged?: boolean; cooks?: number }): FitResult {
  const solver: string[] = [];
  let leftover = 0;
  let verdict: VerdictBand = "tight";
  let detail = "";
  let segments: { label: string; mm: number }[] = [];
  let leftoverLabel = "Walkway left";

  if (mode === "living") {
    const used = v.sofa + v.gap1 + v.table + v.gap2 + v.console;
    leftover = v.room - used;
    verdict = leftover < 600 && leftover >= 0 ? "tootight" : band(leftover, 900, 750);
    if (leftover >= 0 && leftover < 600) verdict = "tootight";
    detail = `Sofa-to-table gap ${cm(v.gap1)} (${v.gap1 < 300 ? "knees will hit the table — aim 35–45cm" : v.gap1 > 500 ? "table is far — aim 35–45cm" : "in the ideal 35–45cm range"}). Main walkways: 90cm comfortable, 75cm minimum.`;
    const maxSofa90 = v.room - (v.gap1 + v.table + v.gap2 + v.console) - 900;
    const maxSofa75 = v.room - (v.gap1 + v.table + v.gap2 + v.console) - 750;
    if (maxSofa90 > 0) solver.push(`For a 90cm walkway, sofa depth max ${cm(maxSofa90)}.`);
    if (maxSofa75 > 0) solver.push(`For a 75cm walkway, sofa depth max ${cm(maxSofa75)}.`);
    if (maxSofa75 <= 0) solver.push("This combination cannot leave a 75cm walkway — try a shallower table/console or the other wall.");
    segments = [
      { label: "Sofa", mm: v.sofa }, { label: "Gap", mm: v.gap1 }, { label: "Table", mm: v.table },
      { label: "Gap", mm: v.gap2 }, { label: "Console", mm: v.console },
    ];
  } else if (mode === "bedroom") {
    leftover = v.room - (v.bed + v.wardrobe);
    verdict = band(leftover, 750, 600);
    leftoverLabel = "Side passage left";
    detail = opts?.hinged
      ? (leftover >= 800 ? "Hinged wardrobe doors can open fully (80cm+ swing zone)." : "Hinged wardrobe doors need about 80cm to open — consider sliding doors.")
      : "Sliding wardrobe doors need no swing zone. Bed side passage: 75cm comfortable, 60cm minimum.";
    const maxBed = v.room - v.wardrobe - 750;
    const maxWardrobe = v.room - v.bed - 600;
    if (maxBed > 0) solver.push(`For a 75cm passage, bed width max ${cm(maxBed)}.`);
    if (maxWardrobe > 0) solver.push(`For a 60cm minimum passage, wardrobe depth max ${cm(maxWardrobe)}.`);
    if (maxBed <= 0) solver.push("Bed + wardrobe cannot leave 75cm here — rotate the bed or use a shallower/sliding wardrobe.");
    segments = [{ label: "Bed", mm: v.bed }, { label: "Wardrobe", mm: v.wardrobe }];
  } else if (mode === "dining") {
    leftover = Math.round((v.room - v.table) / 2);
    verdict = band(leftover, 910, 750);
    leftoverLabel = "Clearance per side";
    detail = leftover >= 910
      ? "Enough to walk behind a seated person (NKBA walk-past guidance 112cm is generous; 91cm is edge-past)."
      : leftover >= 750 ? "Chairs can push back, but walking behind seated people will be tight."
      : "Under 75cm per side, chairs cannot push back properly.";
    const maxTable = v.room - 2 * 910;
    const maxTable75 = v.room - 2 * 750;
    if (maxTable > 0) solver.push(`For 91cm per side, table width max ${cm(maxTable)}.`);
    if (maxTable75 > 0) solver.push(`For 75cm push-back per side, table width max ${cm(maxTable75)}.`);
    segments = [{ label: "Side", mm: leftover }, { label: "Table", mm: v.table }, { label: "Side", mm: leftover }];
  } else if (mode === "kitchen") {
    leftover = v.room - (v.left + v.right);
    const cooks = opts?.cooks ?? 1;
    verdict = leftover < 0 ? "nofit" : leftover >= 1220 ? "comfortable" : leftover >= 1070 ? (cooks === 2 ? "tight" : "comfortable") : leftover >= 910 ? "tight" : "tootight";
    leftoverLabel = "Aisle width";
    detail = "NKBA guidance: work aisle 107cm for one cook, 122cm for two cooks, 91cm is walkway-only. These are planning recommendations, not law.";
    const maxCounter = v.room - v.right - 1070;
    if (maxCounter > 0) solver.push(`For a 107cm one-cook aisle, one counter could be max ${cm(maxCounter)} deep (other side unchanged).`);
    else solver.push("A 107cm aisle is not possible at this width with these counters — check fridge/oven handle depth and consider a single run.");
    segments = [{ label: "Counter", mm: v.left }, { label: "Counter", mm: v.right }];
  } else {
    leftover = v.room - v.cabinet;
    verdict = band(leftover, 900, 750);
    leftoverLabel = "Passage left";
    detail = "Hall passage: 90cm comfortable (UK Part M accessible benchmark for halls), 75cm minimum for everyday use.";
    const max75 = v.room - 750;
    const max90 = v.room - 900;
    if (max75 > 0) solver.push(`Max cabinet depth for 75cm passage: ${cm(max75)}.`);
    if (max90 > 0) solver.push(`Max cabinet depth for 90cm passage: ${cm(max90)}.`);
    if (max75 <= 0) solver.push("Even a slim cabinet leaves under 75cm here — wall hooks or a different wall may work better.");
    segments = [{ label: "Cabinet", mm: v.cabinet }];
  }

  if (leftover < 0) {
    detail = `Furniture is ${cm(Math.abs(leftover))} wider than the space. ${detail}`;
  }
  return { leftoverMm: leftover, verdict, verdictLabel: LABELS[verdict], detail, solver, segments, leftoverLabel };
}

export function defaultsFor(mode: FitMode): Record<string, number> {
  const out: Record<string, number> = {};
  for (const f of MODE_FIELDS[mode]) out[f.key] = f.defaultMm;
  return out;
}
