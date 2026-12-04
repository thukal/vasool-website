import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { ArrowRight, Mic } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { CONTACT_PHONE_HREF } from "@/lib/contact";
import { localizedPath } from "@/lib/langRoutes";

// Illustrative collection feeds — one per product. The first row of each is
// the spoken entry becoming a ledger row.
type Row = { name: string; amount: string; method: string; voice?: boolean };
const PRODUCTS: { key: string; total: string; done: string; voiceLine: string; rows: Row[] }[] = [
  {
    key: "loans",
    total: "₹42,850",
    done: "68",
    voiceLine: "“Arun 500 cash”",
    rows: [
      { name: "Arun K.", amount: "500", method: "Daily loan · Cash", voice: true },
      { name: "Selvi R.", amount: "200", method: "Weekly loan · GPay" },
      { name: "Meena", amount: "150", method: "Daily loan · Cash" },
      { name: "Karthik", amount: "300", method: "EMI · GPay" },
    ],
  },
  {
    key: "chits",
    total: "₹38,000",
    done: "38",
    voiceLine: "“Selvi 1000 chit”",
    rows: [
      { name: "Selvi R.", amount: "1,000", method: "Chit · Month 4", voice: true },
      { name: "Raja", amount: "1,000", method: "Chit · Month 4" },
      { name: "Lakshmi", amount: "500", method: "Savings scheme" },
      { name: "Murugan", amount: "1,000", method: "Chit · Month 4" },
    ],
  },
  {
    key: "products",
    total: "₹21,400",
    done: "52",
    voiceLine: "“Meena 250 fan”",
    rows: [
      { name: "Meena", amount: "250", method: "Fan · Daily" , voice: true },
      { name: "Karthik", amount: "400", method: "Mixie · Weekly" },
      { name: "Priya", amount: "300", method: "Cooker · Daily" },
      { name: "Arun K.", amount: "200", method: "Fan · Daily" },
    ],
  },
  {
    key: "rent",
    total: "₹16,500",
    done: "24",
    voiceLine: "“Cart 11 rent 700”",
    rows: [
      { name: "Cart #11 · Ravi", amount: "700", method: "Weekly rent", voice: true },
      { name: "Cycle 7 · Suresh", amount: "300", method: "Weekly rent" },
      { name: "Cart #4 · Gopal", amount: "700", method: "Weekly rent" },
      { name: "Cycle 2 · Ali", amount: "300", method: "Monthly rent" },
    ],
  },
];

// Where each product chip leads (same order as hero.types in the locale files).
const TYPE_LINKS = [
  "/loan-collection-app",
  "/chit-fund-and-lending-app",
  "/loan-types",
  "/blog/rent-collection-for-cycle-and-cart-rental-shops",
];

const HOLD_MS = 2400; // word stays
const STRIKE_MS = 650; // strike-through plays before the swap

const Hero = () => {
  const { pathname } = useLocation();
  const to = (target: string) => localizedPath(target, pathname);
  const { t } = useTranslation();

  const words = t("hero.words", { returnObjects: true }) as string[];
  const [idx, setIdx] = useState(0);
  const [striking, setStriking] = useState(false);
  const [animate, setAnimate] = useState(false);

  // Rotate only for visitors who haven't asked for reduced motion; everyone
  // else (and crawlers / no-JS) sees the full static title.
  useEffect(() => {
    setAnimate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!animate) return;
    const strike = setTimeout(() => setStriking(true), HOLD_MS);
    const swap = setTimeout(() => {
      setIdx((i) => (i + 1) % PRODUCTS.length);
      setStriking(false);
    }, HOLD_MS + STRIKE_MS);
    return () => {
      clearTimeout(strike);
      clearTimeout(swap);
    };
  }, [animate, idx]);

  const product = PRODUCTS[animate ? idx : 0];

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Warm, airy light ground: a soft emerald wash + faint grid, kept quiet. */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-[-8%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,hsl(159_70%_40%/0.10)_0%,transparent_70%)]" />
        <div className="absolute -bottom-24 left-[-6%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,hsl(37_70%_50%/0.07)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(hsl(156_34%_11%/0.03)_1px,transparent_1px),linear-gradient(90deg,hsl(156_34%_11%/0.03)_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6">
        <div className="grid items-center gap-12 pb-20 pt-24 sm:pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-32">
          {/* Left — message */}
          <div className="max-w-xl">
            <span className="animate-fade-up eyebrow inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-secondary/[0.07] px-3.5 py-1.5 text-secondary">
              <Mic className="h-3.5 w-3.5" />
              {t("hero.badge")}
            </span>

            <h1 className="animate-fade-up-delay-1 mt-6 text-balance text-[2.6rem] font-extrabold leading-[1.05] text-foreground sm:text-6xl lg:text-[4.1rem] lg:leading-[1.03]">
              {t("hero.title1")}{" "}
              {animate ? (
                <>
                  <span className="sr-only">{t("hero.title2")}</span>
                  <span aria-hidden="true" className="relative inline-block">
                    <span
                      key={idx}
                      className="text-gradient inline-block animate-fade-up"
                    >
                      {words[idx]}
                    </span>
                    <span
                      className={`pointer-events-none absolute left-0 top-1/2 h-[0.09em] -translate-y-1/2 rounded-full bg-destructive ease-out ${
                        striking ? "w-full transition-[width]" : "w-0"
                      }`}
                      style={{ transitionDuration: striking ? `${STRIKE_MS - 100}ms` : "0ms" }}
                    />
                  </span>
                </>
              ) : (
                <span className="text-gradient">{t("hero.title2")}</span>
              )}{" "}
              {t("hero.title3")}
            </h1>

            <p className="animate-fade-up-delay-2 mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("hero.description")}
            </p>

            <ul className="animate-fade-up-delay-2 mt-5 flex flex-wrap gap-2">
              {(t("hero.types", { returnObjects: true }) as string[]).map((label, i) => (
                <li key={label}>
                  <a
                    href={to(TYPE_LINKS[i])}
                    className="inline-block rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:border-secondary/40 hover:bg-secondary/[0.07] hover:text-secondary"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="animate-fade-up-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={CONTACT_PHONE_HREF} className="w-full sm:w-auto">
                <Button variant="hero" size="lg" className="w-full sm:w-auto">
                  {t("nav.bookDemo")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <a href={to("/features")} className="w-full sm:w-auto">
                <Button variant="heroOutline" size="lg" className="w-full sm:w-auto">
                  {t("nav.features")}
                </Button>
              </a>
            </div>

            <dl className="animate-fade-up-delay-4 mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6 sm:max-w-md">
              {[
                { v: t("hero.stat1Value"), l: t("hero.stat1Label") },
                { v: t("hero.stat2Value"), l: t("hero.stat2Label") },
                { v: t("hero.stat3Value"), l: t("hero.stat3Label") },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="font-mono-ui text-2xl font-extrabold tracking-tight text-foreground sm:text-[1.7rem]">
                    {s.v}
                  </dt>
                  <dd className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                    {s.l}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right — the collection ledger (signature), light */}
          <div className="animate-fade-up-delay-3 relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-secondary/10 via-transparent to-accent/10 blur-2xl" />
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card-hover">
              {/* Panel head */}
              <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
                <div>
                  <div className="eyebrow text-muted-foreground">Today's collection</div>
                  <div className="mt-1 font-mono-ui text-2xl font-extrabold text-foreground tnum">
                    {product.total}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono-ui text-sm font-bold text-secondary tnum">
                    {product.done}<span className="text-muted-foreground/50"> entries</span>
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    today
                  </div>
                </div>
              </div>

              {/* Route progress */}
              <div className="px-5 pt-4 sm:px-6">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[74%] rounded-full bg-gradient-to-r from-secondary to-accent" />
                </div>
              </div>

              {/* Ledger rows */}
              <div key={product.key} className="animate-fade-up space-y-2 p-4 sm:p-5">
                {product.rows.map((row) => (
                  <div
                    key={`${product.key}-${row.name}`}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-3 ${
                      row.voice
                        ? "bg-secondary/[0.08] ring-1 ring-secondary/20"
                        : "bg-muted/60"
                    }`}
                  >
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        row.voice ? "bg-secondary/15 text-secondary" : "bg-foreground/[0.06] text-muted-foreground"
                      }`}
                    >
                      {row.voice ? (
                        <Mic className="h-4 w-4" />
                      ) : (
                        <span className="font-mono-ui text-xs font-semibold">{row.name[0]}</span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-foreground">
                        {row.name}
                        {row.voice && (
                          <span className="eyebrow ml-2 align-middle text-secondary">voice</span>
                        )}
                      </div>
                      <div className="text-[11px] text-muted-foreground">{row.method}</div>
                    </div>
                    <div className="font-mono-ui text-sm font-bold text-foreground tnum">
                      ₹{row.amount}
                    </div>
                  </div>
                ))}
              </div>

              {/* Voice prompt footer */}
              <div className="flex items-center gap-3 border-t border-border px-5 py-4 sm:px-6">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-white">
                  <span className="absolute inset-0 animate-ping rounded-full bg-secondary/30" />
                  <Mic className="relative h-4 w-4" />
                </span>
                <span className="text-xs text-muted-foreground">
                  {product.voiceLine} → <span className="font-semibold text-secondary">recorded</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
