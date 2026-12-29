import { useEffect, useMemo, useRef, useState } from "react";
import { Ruler, CheckCircle2, AlertTriangle, XCircle, Copy, Check } from "lucide-react";
import { MODE_FIELDS, computeFit, defaultsFor, displayValue, formatMm, parseToMm, validateField, type FitMode, type Unit } from "@/lib/fitChecker";

const MODES: { id: FitMode; label: string }[] = [
  { id: "living", label: "Living room" }, { id: "bedroom", label: "Bedroom" },
  { id: "dining", label: "Dining" }, { id: "kitchen", label: "Kitchen" }, { id: "hallway", label: "Hallway" },
];
const PRESETS: { label: string; mode: FitMode; values: Record<string, number> }[] = [
  { label: "Narrow living room 3.4m", mode: "living", values: { room: 3400 } },
  { label: "Box room 2.4m", mode: "bedroom", values: { room: 2400, bed: 1200, wardrobe: 600 } },
  { label: "Galley kitchen 2.25m", mode: "kitchen", values: { room: 2250, left: 600, right: 600 } },
  { label: "Hallway 90cm", mode: "hallway", values: { room: 900, cabinet: 170 } },
  { label: "Hallway 100cm", mode: "hallway", values: { room: 1000, cabinet: 250 } },
];
const BAND_STYLE: Record<string, string> = {
  comfortable: "bg-emerald-100 text-emerald-900 border-emerald-300",
  tight: "bg-amber-100 text-amber-900 border-amber-300",
  tootight: "bg-red-100 text-red-900 border-red-300",
  nofit: "bg-red-200 text-red-950 border-red-400",
};

export default function ClearanceCalculator({ standalone = false }: { standalone?: boolean }) {
  const [mode, setMode] = useState<FitMode>("living");
  const [unit, setUnit] = useState<Unit>("cm");
  const [values, setValues] = useState<Record<FitMode, Record<string, number>>>(() => ({
    living: defaultsFor("living"), bedroom: defaultsFor("bedroom"), dining: defaultsFor("dining"),
    kitchen: defaultsFor("kitchen"), hallway: defaultsFor("hallway"),
  }));
  const [raw, setRaw] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [hinged, setHinged] = useState(true);
  const [cooks, setCooks] = useState(1);
  const [copied, setCopied] = useState(false);
  const [reportText, setReportText] = useState("");
  const hydrated = useRef(false);

  useEffect(() => {
    if (!standalone || hydrated.current) return;
    hydrated.current = true;
    try {
      const q = new URLSearchParams(window.location.search);
      const m = q.get("mode") as FitMode | null;
      if (m && MODE_FIELDS[m]) {
        setMode(m);
        setValues((prev) => {
          const next = { ...prev, [m]: { ...prev[m] } };
          for (const f of MODE_FIELDS[m]) {
            const p = q.get(f.key);
            if (p) { const mm = parseToMm(p, "cm"); if (mm !== null && !validateField(f, mm)) next[m][f.key] = mm; }
          }
          return next;
        });
      }
    } catch { /* invalid params = defaults */ }
  }, [standalone]);

  const fields = MODE_FIELDS[mode];
  const v = values[mode];
  const result = useMemo(() => computeFit(mode, v, { hinged, cooks }), [mode, v, hinged, cooks]);

  const shareUrl = () => {
    const q = new URLSearchParams({ mode });
    for (const f of fields) q.set(f.key, String(Math.round(v[f.key] / 10)));
    return `https://urban-edge-designs.com/tools/furniture-fit-checker?${q.toString()}`;
  };
  const setFieldMm = (key: string, mm: number) => {
    setValues((prev) => ({ ...prev, [mode]: { ...prev[mode], [key]: mm } }));
    setRaw((prev) => { const n = { ...prev }; delete n[`${mode}:${key}`]; return n; });
    setErrors((prev) => { const n = { ...prev }; delete n[`${mode}:${key}`]; return n; });
  };
  const onText = (key: string, text: string) => {
    const id = `${mode}:${key}`;
    setRaw((prev) => ({ ...prev, [id]: text }));
    const field = fields.find((f) => f.key === key)!;
    const mm = parseToMm(text, unit);
    if (mm === null) { setErrors((p) => ({ ...p, [id]: "Enter a number, e.g. 90" })); return; }
    const err = validateField(field, mm);
    if (err) { setErrors((p) => ({ ...p, [id]: err })); return; }
    setValues((prev) => ({ ...prev, [mode]: { ...prev[mode], [key]: mm } }));
    setErrors((p) => { const n = { ...p }; delete n[id]; return n; });
  };
  const copyReport = async () => {
    const lines = [
      `Furniture Fit Checker — ${MODES.find((m) => m.id === mode)?.label}`,
      ...fields.map((f) => `${f.label}: ${formatMm(v[f.key], unit)}`),
      `${result.leftoverLabel}: ${formatMm(result.leftoverMm, unit)} (${result.verdictLabel})`,
      ...result.solver,
      `Calculated with Urban Edge Furniture Fit Checker: ${shareUrl()}`,
    ].join("\n");
    try { await navigator.clipboard.writeText(lines); setCopied(true); setReportText(""); setTimeout(() => setCopied(false), 2500); }
    catch { setReportText(lines); }
  };
  const totalForBar = Math.max(v.room, result.segments.reduce((a, s) => a + Math.max(s.mm, 0), 0) + Math.max(result.leftoverMm, 0), 1);
  const Icon = result.verdict === "comfortable" ? CheckCircle2 : result.verdict === "tight" ? AlertTriangle : XCircle;
  const leftoverText = result.leftoverMm < 0 ? `−${formatMm(Math.abs(result.leftoverMm), unit)}` : formatMm(result.leftoverMm, unit);

  return (
    <section aria-label="Furniture fit and clearance checker" className="bg-white border border-[#e3d9c6] rounded-2xl p-5 sm:p-7 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="font-serif text-xl sm:text-2xl font-bold flex items-center gap-2">
          <Ruler size={22} className="text-[#8b6f47]" /> Furniture Fit &amp; Clearance Checker
        </h2>
        <div className="flex gap-1" role="group" aria-label="Units">
          {(["cm", "m", "in", "ftin"] as Unit[]).map((u) => (
            <button key={u} type="button" onClick={() => { setUnit(u); setRaw({}); }}
              className={`min-h-[44px] px-3 rounded-lg text-sm font-medium border ${unit === u ? "bg-[#171611] text-white border-[#171611]" : "bg-white border-[#d8cbb2] hover:bg-[#f4eee4]"}`}>
              {u === "ftin" ? "ft+in" : u}
            </button>
          ))}
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1" role="tablist" aria-label="Room mode">
        {MODES.map((m) => (
          <button key={m.id} type="button" role="tab" aria-selected={mode === m.id} onClick={() => setMode(m.id)}
            className={`shrink-0 min-h-[44px] px-4 rounded-full text-sm font-medium border ${mode === m.id ? "bg-[#8b6f47] text-white border-[#8b6f47]" : "bg-white border-[#d8cbb2] hover:bg-[#f4eee4]"}`}>
            {m.label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 my-3">
        {PRESETS.map((p) => (
          <button key={p.label} type="button"
            onClick={() => { setMode(p.mode); setValues((prev) => ({ ...prev, [p.mode]: { ...prev[p.mode], ...p.values } })); setRaw({}); setErrors({}); }}
            className="min-h-[44px] px-3 rounded-lg bg-[#f4eee4] border border-[#e3d9c6] text-xs font-medium hover:bg-[#ece2cf]">{p.label}</button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {fields.map((f) => {
          const id = `${mode}:${f.key}`;
          const err = errors[id];
          return (
            <div key={f.key}>
              <label htmlFor={id} className="block text-sm font-medium mb-1">{f.label}</label>
              <div className="flex items-center gap-2">
                <button type="button" aria-label={`Decrease ${f.label}`} className="min-w-[44px] min-h-[44px] rounded-lg border border-[#d8cbb2] bg-white text-lg"
                  onClick={() => setFieldMm(f.key, Math.max(f.minMm, v[f.key] - 10))}>−</button>
                <input id={id} inputMode="decimal" autoComplete="off"
                  className={`w-full min-h-[44px] rounded-lg border px-3 text-base ${err ? "border-red-500" : "border-[#d8cbb2]"}`}
                  value={raw[id] ?? displayValue(v[f.key], unit)} onChange={(e) => onText(f.key, e.target.value)}
                  aria-invalid={!!err} aria-describedby={err ? `${id}-err` : undefined} />
                <button type="button" aria-label={`Increase ${f.label}`} className="min-w-[44px] min-h-[44px] rounded-lg border border-[#d8cbb2] bg-white text-lg"
                  onClick={() => setFieldMm(f.key, Math.min(f.maxMm, v[f.key] + 10))}>+</button>
              </div>
              <input type="range" aria-label={`${f.label} slider`} className="w-full mt-2 accent-[#8b6f47]"
                min={f.sliderMinCm} max={f.sliderMaxCm} step={1}
                value={Math.min(f.sliderMaxCm, Math.max(f.sliderMinCm, Math.round(v[f.key] / 10)))}
                onChange={(e) => setFieldMm(f.key, Number(e.target.value) * 10)} />
              {err && <p id={`${id}-err`} className="text-sm text-red-700 mt-1">{err}</p>}
            </div>
          );
        })}
      </div>
      {mode === "bedroom" && (
        <div className="flex flex-wrap gap-2 mt-4" role="group" aria-label="Wardrobe door type and bed sizes">
          <button type="button" onClick={() => setHinged(true)} className={`min-h-[44px] px-4 rounded-lg border text-sm font-medium ${hinged ? "bg-[#171611] text-white" : "bg-white border-[#d8cbb2]"}`}>Hinged doors</button>
          <button type="button" onClick={() => setHinged(false)} className={`min-h-[44px] px-4 rounded-lg border text-sm font-medium ${!hinged ? "bg-[#171611] text-white" : "bg-white border-[#d8cbb2]"}`}>Sliding doors</button>
          {([["Single 90", 900], ["Small double 120", 1200], ["Double 135", 1350], ["King 150", 1500], ["Super king 180", 1800]] as [string, number][]).map(([label, mm]) => (
            <button key={label} type="button" onClick={() => setFieldMm("bed", mm)}
              className="min-h-[44px] px-3 rounded-lg bg-[#f4eee4] border border-[#e3d9c6] text-xs font-medium">{label}</button>
          ))}
        </div>
      )}
      {mode === "kitchen" && (
        <div className="flex gap-2 mt-4" role="group" aria-label="Number of cooks">
          {[1, 2].map((n) => (
            <button key={n} type="button" onClick={() => setCooks(n)}
              className={`min-h-[44px] px-4 rounded-lg border text-sm font-medium ${cooks === n ? "bg-[#171611] text-white" : "bg-white border-[#d8cbb2]"}`}>
              {n} cook{n === 2 ? "s" : ""}
            </button>
          ))}
        </div>
      )}
      <div className="mt-6" aria-live="polite">
        <div className={`border rounded-xl px-4 py-3 flex items-center gap-3 ${BAND_STYLE[result.verdict]}`}>
          <Icon size={24} aria-hidden />
          <div>
            <p className="font-bold text-lg leading-tight">{result.leftoverLabel}: {leftoverText} — {result.verdictLabel}</p>
            <p className="text-sm">{result.detail}</p>
          </div>
        </div>
        <div className="mt-4" aria-hidden>
          <div className="flex w-full h-8 rounded-lg overflow-hidden border border-[#d8cbb2] text-[10px] sm:text-xs">
            {result.segments.map((s, i) => (
              <div key={i} className="bg-[#d8cbb2]/70 border-r border-white flex items-center justify-center overflow-hidden whitespace-nowrap"
                style={{ width: `${Math.max(0, (Math.max(s.mm, 0) / totalForBar) * 100)}%` }}>{s.label} {formatMm(s.mm, unit)}</div>
            ))}
            <div className={`flex items-center justify-center overflow-hidden whitespace-nowrap font-semibold ${result.leftoverMm < 0 ? "bg-red-300" : "bg-emerald-200"}`}
              style={{ width: `${Math.max(0, (Math.max(result.leftoverMm, 0) / totalForBar) * 100)}%` }}>
              {result.leftoverMm >= 0 ? `Left ${formatMm(result.leftoverMm, unit)}` : ""}
            </div>
          </div>
        </div>
        {result.solver.length > 0 && (
          <ul className="mt-4 space-y-1 text-sm sm:text-base">{result.solver.map((s) => <li key={s}>💡 {s}</li>)}</ul>
        )}
        <button type="button" onClick={copyReport}
          className="mt-5 min-h-[44px] px-5 rounded-lg bg-[#171611] text-white font-medium inline-flex items-center gap-2 hover:bg-[#2a2822]">
          {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? "Copied" : "Copy result + share link"}
        </button>
        {reportText && (
          <textarea readOnly value={reportText} rows={8} className="mt-3 w-full rounded-lg border border-[#d8cbb2] p-3 text-sm"
            aria-label="Your result report — select and copy" onFocus={(e) => e.target.select()} />
        )}
      </div>
      <div className={`fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t px-4 py-2 flex items-center gap-2 ${BAND_STYLE[result.verdict]}`} aria-hidden>
        <Icon size={20} />
        <span className="font-bold text-sm">{result.leftoverLabel}: {leftoverText} — {result.verdictLabel}</span>
      </div>
    </section>
  );
}
