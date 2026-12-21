import { useEffect, useRef } from "react";
import { UNIQUE_CUSTOMERS, splitIntoRows } from "@/data/customers";

// One entry per row. `duration` is the time for one full loop; a negative
// `delay` starts the row part-way through its loop so rows never line up.
const ROWS = [
  { direction: "rtl", duration: 35, delay: 0 },
  { direction: "ltr", duration: 42, delay: -15 },
  { direction: "rtl", duration: 48, delay: -27 },
  { direction: "ltr", duration: 38, delay: -9 },
] as const;

// Computed once at module load — the component itself holds no state.
const ROW_NAMES = splitIntoRows(UNIQUE_CUSTOMERS, ROWS.length);

const NameList = ({ names, hidden }: { names: string[]; hidden?: boolean }) => (
  <ul
    className="marquee-group"
    aria-hidden={hidden || undefined}
    // The duplicate copy exists only for the seamless loop.
    {...(hidden ? { "data-marquee-clone": "" } : {})}
  >
    {names.map((name) => (
      <li key={name} className="marquee-card">
        {name}
      </li>
    ))}
  </ul>
);

const CustomerShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Pause the CSS animations while the section is off-screen (saves battery on
  // phones). Toggles a data attribute directly, so React never re-renders.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      el.dataset.offscreen = entry.isIntersecting ? "false" : "true";
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="customer-showcase-heading"
      className="relative overflow-hidden border-y border-border/60 bg-gradient-to-b from-background via-muted/40 to-background py-16 sm:py-24"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-secondary">300+ Businesses Growing with Vasool</span>
          <h2
            id="customer-showcase-heading"
            className="mt-3 text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl"
          >
            Trusted by <span className="text-gradient">300+</span> Businesses
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Finance professionals and businesses across India trust Vasool to simplify their
            lending, collections and financial operations.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-3 sm:mt-14 sm:gap-4">
        {ROWS.map((row, i) => (
          <div
            key={i}
            className="marquee-row"
            data-direction={row.direction}
            tabIndex={0}
            role="group"
            aria-label={`Customers, row ${i + 1} of ${ROWS.length}`}
            style={
              {
                "--marquee-duration": `${row.duration}s`,
                "--marquee-delay": `${row.delay}s`,
              } as React.CSSProperties
            }
          >
            <div className="marquee-track">
              <NameList names={ROW_NAMES[i]} />
              <NameList names={ROW_NAMES[i]} hidden />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CustomerShowcase;
