"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Manrope, Instrument_Serif, JetBrains_Mono } from "next/font/google";

const sans = Manrope({ subsets: ["latin"], weight: ["500", "600", "800"] });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"] });

type Tag = "e-commerce" | "brand" | "web";
type Filter = "all" | Tag;

interface Item {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  sector: string;
  tags: Tag[];
  stars: number;
}

// Replace with real client quotes.
const ITEMS: Item[] = [
  { id: "t1", sector: "Tow", stars: 5, tags: ["web", "brand"], name: "Sarah Duarte", role: "Client", company: "Client",
    quote: "My car broke down on the highway at night,and the driver arrived in under 30min. Calm, professional, and got me home safely." 
  },
  { id: "t2", sector: "Tow", stars: 5, tags: ["web"], name: "Sofia M.", role: "Facility Manager", company: "Mira Shippers",
    quote: "They quoted me upfront and the final bill matched exactly. No hidden fees, no surprices. Rare to fing that in this industry." 
  },
  { id: "t3", sector: "Tow", stars: 5, tags: ["e-commerce", "web"], name: "Jonas Berg", role: "CEO", company: "Tek Motors",
    quote: "The towed my SUV without a single scratch and explained every step. You can tell they care about your vehicle ." 
  },
  { id: "t4", sector: "Storage", stars: 5, tags: ["brand", "web"], name: "James T", role: "Client", company: "Client",
    quote: "I've used them twice now. Both times the team was courteous, on time, and made a stressful day much easier." 
  },
];

const BREAKDOWN: Record<number, number> = { 5: 101, 4: 11, 3: 0, 2: 0, 1: 0 };
const LEVELS = [5, 4, 3, 2, 1];
const SOURCES = ["Google", "Direct"];
const WOULD_HIRE_AGAIN = 98;

// const FILTERS: { id: Filter; label: string }[] = [
//   { id: "all", label: "All" },
//   { id: "e-commerce", label: "E-commerce" },
//   { id: "brand", label: "Brand" },
//   { id: "web", label: "Web" },
// ];

const label = `${mono.className} text-[11px] uppercase tracking-[0.18em] text-[#8a8a8d]`;

function RatingCard() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const total = LEVELS.reduce((n, l) => n + BREAKDOWN[l], 0);
  const max = Math.max(...LEVELS.map((l) => BREAKDOWN[l]));
  const average = LEVELS.reduce((n, l) => n + l * BREAKDOWN[l], 0) / total;

  return (
    <section aria-label="Overall rating" className="border border-[#2f2f31] bg-[#171718]">
      <header className={`${label} flex items-center justify-between border-b border-[#2f2f31] px-5 py-3`}>
        <span>Overall rating</span>
      </header>

      <div className="grid gap-6 p-5 sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-6">
        <p className={`${sans.className} flex items-baseline gap-1 font-extrabold leading-none tracking-tighter`}>
          <span className="text-8xl sm:text-9xl">{average.toFixed(1)}</span>
          <span className={`${serif.className} text-2xl font-normal italic text-[#8a8a8d]`}>/5</span>
        </p>

        <ul className="flex flex-col justify-center gap-3">
          {LEVELS.map((l, i) => (
            <li key={l} className={`${mono.className} grid grid-cols-[2rem_1fr_2.5rem] items-center gap-3 text-xs`}>
              <span>{l}★</span>
              <span className="h-1.5 bg-[#2f2f31]">
                <span
                  className="block h-full origin-left bg-[#c68f0e] motion-reduce:transition-none"
                  style={{ 
                    width: `${(BREAKDOWN[l] / max) * 100}%`,
                    transform: ready ? "scaleX(1)" : "scaleX(0)",
                    transition: `transform 900ms cubic-bezier(0.22,1,0.36,1) ${i * 90}ms`,
                  }}
                />
              </span>
              <span className="text-right text-[#8a8a8d]">{BREAKDOWN[l]}</span>
            </li>
          ))}
        </ul>
      </div>

      <footer className={`${label} flex flex-wrap justify-between gap-2 border-t border-[#2f2f31] px-5 py-3`}>
        <span>{SOURCES.join(" · ")}</span>
        <span>{WOULD_HIRE_AGAIN}% would call again</span>
      </footer>
    </section>
  );
}


/**
 * Scroll-linked edge fade: a card is fully visible in the middle of the
 * viewport and dims as it approaches the top or bottom edge.
 */
const EDGE_ZONE = 0.22; // share of viewport height, at each edge, where fading happens
const MIN_OPACITY = 0.18;

function FadeOnScroll({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const zone = vh * EDGE_ZONE;
      // distance of the card's nearest edge zone: use the card's centre so tall cards fade evenly
      const centre = r.top + r.height / 2;
      const fromEdge = Math.min(centre, vh - centre);
      const t = Math.min(1, Math.max(0, fromEdge / zone));
      const eased = t * t * (3 - 2 * t); // smoothstep
      el.style.opacity = String(MIN_OPACITY + (1 - MIN_OPACITY) * eased);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const ro = new ResizeObserver(schedule); // re-run when filtering reflows the grid
    ro.observe(document.documentElement);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <li ref={ref} className={className} style={{ willChange: "opacity" }}>
      {children}
    </li>
  );
}

function Grid() {
  const [active, setActive] = useState<Filter>("all");
  const visible = useMemo(
    () => (active === "all" ? ITEMS : ITEMS.filter((t) => t.tags.includes(active))),
    [active],
  );

  return (
    <div>
      {/* <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <p className={label} aria-live="polite">
          Filter · {String(visible.length).padStart(2, "0")} shown
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter testimonials">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => setActive(f.id)}
              className={`${mono.className} border px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2f2f0] ${
                active === f.id
                  ? "border-[#f2f2f0] bg-[#f2f2f0] text-[#171718]"
                  : "border-[#8a8a8d]/50 text-[#f2f2f0] hover:border-[#f2f2f0]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div> */}

      <ul className="columns-1 gap-4 md:columns-2">
        {visible.map((t) => (
          <FadeOnScroll key={t.id} className="mb-4 break-inside-avoid">
            <figure className="border border-[#2f2f31] bg-gradient-to-b from-[#1c1c1e] to-[#f6da9e] p-6">
              <div className={`${label} flex items-center justify-between`}>
                <span role="img" aria-label={`${t.stars} out of 5 stars`} className="text-amber-500 tracking-[0.2em] text-[#f2f2f0]">
                  {"★".repeat(t.stars)}
                </span>
                <span>{t.sector}</span>
              </div>

              <blockquote className={`${serif.className} mt-4 text-[1.7rem] leading-[1.15] tracking-tight`}>
                “{t.quote}”
              </blockquote>

              <figcaption className="mt-4 border-t border-[#2f2f31] pt-4">
                <p className={`${sans.className} text-[15px] font-semibold`}>{t.name}</p>
                <p className={`${label} text-gray-950 mt-1 tracking-[0.16em]`}>
                  {t.role} · {t.company}
                </p>
              </figcaption>
            </figure>
          </FadeOnScroll>
        ))}
      </ul>
    </div>
  );
}

export default function Testimonial() {
  return (
    <main className={`${sans.className} min-h-screen bg-[#2b2b2d] text-[#f2f2f0] antialiased`}>
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-20">
        <h1 className="text-3xl font-extrabold leading-[0.95] tracking-tighter sm:text-8xl">
         Our clients <em className={`${serif.className} font-normal`}>words.</em>
        </h1>

        <div className="mt-10 sm:mt-14">
          <RatingCard />
        </div>

        <div className="mt-10">
          <Grid />
        </div>
      </div>
    </main>
  );
}