import { Link } from "react-router";
import ClearanceCalculator from "@/components/ClearanceCalculator";
import { usePageMeta } from "@/lib/usePageMeta";
import { getRouteMeta } from "@/lib/routeMeta";

const FAQS = [
  { q: "How much walkway should I leave in a small living room?", a: "90cm is comfortable for a main walkway and 75cm is the practical minimum. Below 60cm most people turn sideways, especially carrying a tray or laundry basket." },
  { q: "How deep can a sofa be in a 3.4m wide room?", a: "With a 55cm coffee table, 40cm gaps each side and a 38cm TV console, a 77cm-deep sofa leaves a 90cm walkway; a 92cm sofa leaves 75cm. Try your exact sizes in the checker above." },
  { q: "How much space do I need beside a bed?", a: "75cm is comfortable, 60cm is the minimum to get in and out and make the bed. Hinged wardrobe doors need about 80cm of clear space to open fully; sliding doors need none." },
  { q: "What is the minimum galley kitchen aisle width?", a: "NKBA planning guidance is 107cm for one cook and 122cm for two cooks. 91cm is walkway-only width, so cooking in a 91–106cm aisle feels tight, especially with oven doors open." },
  { q: "How deep can a shoe cabinet be in a 100cm hallway?", a: "A 25cm cabinet leaves a 75cm passage, the everyday minimum. For a 90cm passage the cabinet can be only 10cm deep, so most 100cm halls suit a slim 15–17cm tilt-out cabinet, leaving 83–85cm." },
  { q: "How do I measure my room for the checker?", a: "Measure wall to wall at floor level, then subtract skirting boards, radiators and door swing. Measure furniture at its deepest point, including handles and reclined backs." },
  { q: "Does the checker work in inches and feet?", a: "Yes — switch units at the top. Calculations are stored in millimetres internally, so switching between cm, metres, inches and feet/inches does not drift your numbers." },
];

export default function FurnitureFitPage() {
  const meta = getRouteMeta("/tools/furniture-fit-checker");
  usePageMeta(meta.title, meta.description);

  return (
    <div className="bg-[#f8f5ee] font-sans text-[#171611] min-h-screen pb-28 lg:pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 space-y-10">
        <header className="space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-wider text-[#171611]/60">
            <Link to="/" className="underline underline-offset-2">Home</Link> {" / "} Tools {" / "} Furniture Fit Checker
          </nav>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            Furniture Fit &amp; Clearance Checker — Will It Fit Your Room?
          </h1>
          <div className="bg-[#f4eee4] border border-[#8b6f47]/30 rounded-2xl p-5">
            <p className="font-medium leading-relaxed">
              Quick answer: leave <strong>90cm</strong> for a comfortable main walkway, <strong>75cm</strong> minimum.
              Enter your room and furniture sizes below — the checker subtracts every piece and gap
              (walkway = room width − furniture − gaps) and tells you what is left, plus the maximum
              furniture depth that still fits. Free, cm &amp; inches, no sign-up.
            </p>
          </div>
          <p className="text-sm text-[#171611]/70">Built by Urban Edge Design · Method &amp; sources below · Updated 29 December 2026</p>
        </header>

        <ClearanceCalculator standalone />
        <noscript>
          <p className="bg-amber-100 border border-amber-300 rounded-xl p-4">
            The interactive checker needs JavaScript. The formula is simple: walkway left = room width
            minus furniture depths minus gaps. Aim for 90cm, never below 75cm for a main walkway.
          </p>
        </noscript>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-bold">Clearance table: minimum vs comfortable</h2>
          <div className="overflow-x-auto bg-white border border-[#e3d9c6] rounded-2xl">
            <table className="w-full text-sm sm:text-base">
              <thead><tr className="bg-[#f4eee4] text-left"><th className="p-3">Space</th><th className="p-3">Minimum</th><th className="p-3">Comfortable</th><th className="p-3">Source</th></tr></thead>
              <tbody>
                {[
                  ["Main walkway", "75cm", "90cm", "Planning ranges"],
                  ["Sofa to coffee table gap", "35cm", "40–45cm", "Planning ranges"],
                  ["Bed side passage", "60cm", "75cm", "Planning ranges / Part M access benchmark"],
                  ["Hinged wardrobe swing", "80cm", "80cm+", "Planning ranges"],
                  ["Dining chair push-back (per side)", "75cm", "91cm walk-behind", "NKBA seating guidance"],
                  ["Kitchen work aisle, one cook", "91cm walkway only", "107cm", "NKBA guidelines"],
                  ["Kitchen work aisle, two cooks", "107cm", "122cm", "NKBA guidelines"],
                  ["Hallway passage", "75cm", "90cm", "UK Part M hall benchmark"],
                ].map((r) => (
                  <tr key={r[0]} className="border-t border-[#eee5d3]">{r.map((c) => <td key={c} className="p-3">{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-bold">Worked examples</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <article className="bg-white border border-[#e3d9c6] rounded-2xl p-5">
              <h3 className="font-bold mb-2">Narrow living room, 3.4m</h3>
              <p className="text-sm leading-relaxed">340 − (90 sofa + 40 gap + 55 table + 40 gap + 38 console) = <strong>77cm walkway — tight but workable</strong>. A 77cm-deep sofa would give the full 90cm.</p>
            </article>
            <article className="bg-white border border-[#e3d9c6] rounded-2xl p-5">
              <h3 className="font-bold mb-2">Box room bedroom, 2.4m</h3>
              <p className="text-sm leading-relaxed">240 − (135 double bed + 60 wardrobe) = <strong>45cm — too tight</strong>. A 120cm small double leaves 60cm, the minimum; sliding wardrobe doors help.</p>
            </article>
            <article className="bg-white border border-[#e3d9c6] rounded-2xl p-5">
              <h3 className="font-bold mb-2">Galley kitchen, 2.25m</h3>
              <p className="text-sm leading-relaxed">225 − (60 + 60 counters) = <strong>105cm aisle — tight</strong>, 2cm under the NKBA one-cook guideline of 107cm. Check oven and fridge handle depth.</p>
            </article>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold">How the checker works</h2>
          <p className="leading-relaxed text-[#171611]/85">
            Every mode is a cross-section: the checker adds furniture depths and the gaps between them,
            subtracts the total from your room width, and judges what is left against the clearance
            table above. If furniture is wider than the room, it shows exactly how many centimetres
            over you are — never a hidden zero. The solver works backwards: maximum furniture size =
            room width − everything else − target walkway.
          </p>
          <h3 className="font-serif text-xl font-bold pt-2">Sources &amp; method</h3>
          <ul className="list-disc pl-5 space-y-2 text-[#171611]/85 leading-relaxed">
            <li><strong>NKBA Kitchen Planning Guidelines:</strong> work aisle 107cm (one cook), 122cm (two cooks), walkway 91cm. Planning recommendations, not law.</li>
            <li><strong>UK Approved Document M:</strong> 900mm hall width and 750mm bedroom access route used as accessible benchmarks for new dwellings — older flats may differ.</li>
            <li><strong>Ergonomic planning ranges:</strong> 90/75cm walkways, 35–45cm sofa-to-table gap, 60/75cm bed passage — commonly used ranges, labelled as guidance, not tested claims.</li>
          </ul>
          <p className="text-sm text-[#171611]/70">
            Planning tool only — not building-control or accessibility advice. Measure your actual room
            with a tape before ordering, including skirting, radiators and door swing.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold">Frequently asked questions</h2>
          {FAQS.map((f) => (
            <details key={f.q} className="bg-white border border-[#e3d9c6] rounded-xl p-4">
              <summary className="font-semibold cursor-pointer min-h-[44px] flex items-center">{f.q}</summary>
              <p className="mt-2 text-[#171611]/85 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold">Guides that use these clearances</h2>
          <ul className="space-y-2">
            {[
              ["/ideas/small-space-dimensions-guide", "Small-space dimensions guide: 50+ furniture clearances"],
              ["/ideas/narrow-living-room-layout-ideas-with-tv-and-dining", "Narrow living room layout with TV and dining"],
              ["/ideas/small-bedroom-layout-ideas-for-box-rooms", "Box room layout ideas with exact sizes"],
              ["/ideas/l-shaped-vs-galley-kitchen-for-compact-flats", "L-shaped vs galley kitchen for compact flats"],
              ["/ideas/small-entryway-storage-ideas", "Small entryway storage ideas"],
              ["/ideas/studio-apartment-layout-ideas", "Studio apartment layout ideas: 5 floor plans with sizes"],
            ].map(([to, label]) => (
              <li key={to}><Link to={to} className="text-[#8b6f47] font-medium underline underline-offset-2 hover:text-[#171611]">{label}</Link></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
