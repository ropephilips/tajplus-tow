"use client";

import Image from "next/image";
import { useState } from "react";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";

/* ---------- Fonts ---------- */
const displayFont = Inter_Tight({ subsets: ["latin"], weight: ["500", "600"] });
const serifFont = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic" });
const monoFont = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"] });

const display = displayFont.className;
const serif = serifFont.className;
const mono = monoFont.className;

/* ---------- Data (replace with real projects) ---------- */
type Category = "web" | "e-commerce" | "brand";
type Filter = "all" | Category;

interface Project {
  slug: string;
  title: string;
  category: Category;
  label: string; // shown under the title; can differ from the filter category
  image: string; // put files in /public/work/
  alt: string;
}

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "web", label: "Storage" },
  { key: "e-commerce", label: "Tow" },
];

const projects: Project[] = [
  { slug: "Flatbed vehicle towing", title: "Flatbed vehicle ", category: "e-commerce", label: "towing", image: "/images/img5.PNG", alt: "Black wool coat draped over a chrome chair beside a stone plinth" },
  { slug: "Vehicle transportation", title: "Vehicle Transportation", category: "brand", label: "logistics", image: "/images/img4.PNG", alt: "Halden coffee bags and a white cup on rough stone steps" },
  { slug: "Medium & Heavy recovery", title: "Medium & Heavy vehicle", category: "e-commerce", label: "towing", image: "/images/img3.PNG", alt: "Kestrel Outdoor storefront" },
  { slug: "Assistance & breakdown recovery", title: "Breakdown, Accident & Off-road", category: "web", label: "recovery", image: "/images/img2.PNG", alt: "Marrow Studio website" },
  { slug: "Wheel-lifting towing", title: "Wheel - lifting", category: "brand", label: "towing", image: "/images/img1.PNG", alt: "Pale Meridian brand identity" },
  { slug: "Storage", title: "Storage Facility", category: "e-commerce", label: "Coming Soon", image: "/images/img7.PNG", alt: "Oakline Furniture product page" },
];

const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- Component ---------- */
export default function Services() {
  const [active, setActive] = useState<Filter>("all");

  const visible =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  const countFor = (key: Filter) =>
    key === "all" ? projects.length : projects.filter((p) => p.category === key).length;

  return (
    <main className="bg-[#2b2b2c]">
      {/* ...services hero / offerings go above */}
      <section id="services"
        aria-labelledby="selected-work-title"
        className="bg-[linear-gradient(135deg,#313132_0%,#3b3b3c_100%)] px-5 py-12 text-[#f4f4f2] md:px-14 md:py-18"
      >
        <h2
          id="selected-work-title"
          className={`${display} text-[clamp(2.5rem,11vw,5rem)] font-semibold leading-[0.95] tracking-tighter`}
        >
          Service{" "}
          <span className={`${serif} font-normal italic tracking-[-0.02em]`}>offerings.</span>
        </h2>

        {/* Filters */}
        <div role="group" aria-label="Filter projects" className="mt-4 flex flex-wrap gap-2 md:mt-8">
          {filters.map(({ key, label }) => {
            const isActive = key === active;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(key)}
                className={`${mono} flex items-center gap-3 border px-4 py-3 text-sm uppercase tracking-[0.14em] outline-offset-4 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f4f4f2] md:px-8 md:py-[1.05rem] ${
                  isActive
                    ? "border-[#f4f3f2] bg-[#f4f3f2] text-[#2a2a2b]"
                    : "border-white/25 text-[#f4f4f2] hover:border-[#cf951a]"
                }`}
              >
                {label}
                <span className={isActive ? "text-[#2a2a2b]/50" : "text-white/45"}>
                  {pad(countFor(key))}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid: 1px lines come from gap-px over a tinted background */}
        <div className="relative mt-6 md:mt-8">
          <span aria-hidden className="absolute -left-1 -top-1 z-10 size-2 bg-[#f4f4f2]" />
          <span aria-hidden className="absolute -right-1 -top-1 z-10 size-2 bg-[#f4f4f2]" />

          <ul className="grid grid-cols-1 gap-px border border-[#C9A227] bg-[#f7c31a] md:grid-cols-2">
            {visible.map((p, i) => (
              <li key={p.slug} className="bg-[#363637]">
                <div
                  className="group block p-5 outline-offset-[-6px] focus-visible:outline-2 focus-visible:outline-[#f4f4f2] md:p-9"
                >
                  <div className={`${mono} flex justify-between text-sm tracking-[0.2em] text-white/55`}>
                    <span>{pad(i + 1)}</span>
                  </div>

                  <div className="relative mt-5 aspect-3/2 overflow-hidden border border-white/15 bg-[#2c2c2d]">
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="object-cover grayscale motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-3">
                    <div>
                      <h3 className={`${display} text-2xl font-medium tracking-[-0.02em] md:text-4xl`}>
                        {p.title}
                      </h3>
                      <p className={`${mono} mt-2 text-xs uppercase tracking-[0.18em] text-white/55`}>
                        {p.label}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
            {/* Keeps the last divider intact when the count is odd on desktop */}
            {visible.length % 2 === 1 && (
              <li aria-hidden className="hidden bg-[#363637] md:block" />
            )}
          </ul>
        </div>
      </section>
    </main>
  );
}
