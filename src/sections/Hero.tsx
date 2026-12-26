import { useEffect, useRef } from "react";
import { Link } from "@/lib/router";
import { TRUST_ITEMS } from "@/data/site";
import { Icon } from "@/components/primitives";
import { cn } from "@/utils/cn";

const GLANCE: { icon: "clock" | "pin" | "fileCheck"; label: string; detail: string }[] = [
  { icon: "clock", label: "Available 24/7", detail: "Monday to Sunday" },
  { icon: "pin", label: "Kigali & Rusumo Border", detail: "Rwanda" },
  { icon: "fileCheck", label: "Customs Clearance & Cargo Transport", detail: "Port to final destination" },
];

function AtAGlanceCard({ className }: { className?: string }) {
  return (
    <aside className={cn("glass-hero relative overflow-hidden p-5 sm:p-6", className)} aria-label="At a Glance">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-amber/25 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
      />

      <div className="relative flex items-center gap-2.5">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] border border-amber/35 bg-amber/15 text-amber">
          <Icon name="compass" className="h-4 w-4" />
        </span>
        <h2 className="font-display text-[15px] font-bold tracking-[-0.01em] text-white">At a Glance</h2>
        <span className="ml-auto text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/40">
          Victory · RW
        </span>
      </div>

      <ul className="relative mt-4 divide-y divide-white/10 border-t border-white/10">
        {GLANCE.map((item) => (
          <li key={item.label} className="flex items-start gap-3 py-3">
            <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-[10px] border border-white/12 bg-white/[0.06] text-amber">
              <Icon name={item.icon} className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-[13.5px] font-bold leading-snug tracking-[-0.005em] text-white">
                {item.label}
              </span>
              <span className="mt-0.5 block text-[12px] leading-snug text-white/55">{item.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const updateParallax = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const section = sectionRef.current;
        const background = backgroundRef.current;
        const content = contentRef.current;
        if (!section || !background || !content) return;

        const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / section.offsetHeight));
        background.style.transform = `translate3d(0, ${progress * 10}%, 0) scale(${1 + progress * 0.16})`;
        content.style.transform = `translate3d(0, ${progress * -95}px, 0)`;
        content.style.opacity = String(Math.max(0, 1 - progress / 0.72));
      });
    };

    updateParallax();
    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-navy-deep text-white"
      aria-labelledby="hero-title"
    >
      <div ref={backgroundRef} aria-hidden="true" className="absolute -inset-[4%]">
        <img
          src="/images/victory-hero-cargo-ship.jpg"
          alt="International container cargo ship sailing through deep blue ocean with a visible wake"
          className="hero-image h-full w-full object-cover object-[62%_center] md:object-center"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero-vignette absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_20%,rgba(143,199,242,.12),transparent_38%)]"
      />

      <div ref={contentRef} className="shell relative z-10 flex w-full flex-1 items-center py-28 sm:py-32 md:py-36 xl:py-0 xl:pb-32">
        <div className="w-full max-w-[800px] xl:max-w-[64%]">
          <p
            className="hero-rise glass inline-flex items-center gap-3 rounded-full px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white sm:text-[10px]"
            style={{ animationDelay: "180ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber shadow-[0_0_0_4px_rgba(245,163,59,.13)]" />
            Victory Clearing Agency
          </p>
          <h1 id="hero-title" className="hero-title mt-7 text-white">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block" style={{ animationDelay: "320ms" }}>Global Cargo.</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-line-inner block" style={{ animationDelay: "440ms" }}>
                <span className="text-sky">Seamless</span> Clearance.
              </span>
            </span>
          </h1>
          <p
            className="hero-rise mt-6 max-w-[570px] font-hero-body text-[15px] leading-7 text-white/78 sm:text-base sm:leading-8 md:text-[17px]"
            style={{ animationDelay: "660ms" }}
          >
            Reliable customs clearance, freight forwarding and cargo transportation from the port of loading to your
            final destination.
          </p>
          <div
            className="hero-rise mt-8 flex flex-col gap-3 min-[420px]:flex-row sm:mt-9"
            style={{ animationDelay: "780ms" }}
          >
            <Link to="/contact#quote" className="btn btn-primary min-[420px]:min-w-[184px]">
              Request a Quote
              <span className="btn-arrow">
                <Icon name="arrowRight" className="h-[17px] w-[17px]" strokeWidth={2} />
              </span>
            </Link>
            <Link to="/services" className="btn btn-glass min-[420px]:min-w-[174px]">
              Explore Services
              <span className="btn-arrow">
                <Icon name="arrowRight" className="h-[17px] w-[17px]" strokeWidth={2} />
              </span>
            </Link>
          </div>
          <p
            className="hero-rise mt-7 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.13em] text-white/55"
            style={{ animationDelay: "920ms" }}
          >
            <Icon name="pin" className="h-[13px] w-[13px] text-amber" />
            Kigali <span className="h-3 w-px bg-white/30" /> Rusumo Border <span className="h-3 w-px bg-white/30" /> Rwanda
          </p>
        </div>
      </div>

      {/* At a Glance — stacked after the hero copy on small screens, floating in the lower-right on wide screens. */}
      <div className="relative z-10 w-full pb-8 sm:pb-10 xl:absolute xl:inset-x-0 xl:bottom-24 xl:pb-0">
        <div className="shell flex justify-end">
          <AtAGlanceCard className="w-full max-w-[380px] xl:w-[334px] xl:animate-[floatSoft_7s_ease-in-out_2s_infinite_alternate]" />
        </div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/55 md:flex">
        <span className="text-[8px] font-bold uppercase tracking-[0.25em]">Scroll to explore</span>
        <span className="h-8 w-px overflow-hidden bg-white/20">
          <span className="scroll-line block h-full w-full bg-amber" />
        </span>
      </div>
    </section>
  );
}

/** Four-point capability and availability strip that anchors the hero to the page. */
export function TrustStrip() {
  return (
    <section aria-labelledby="trust-strip-title" className="relative z-20 bg-transparent">
      <h2 id="trust-strip-title" className="sr-only">
        How Victory Clearing Agency can support your cargo
      </h2>
      <div className="shell -mt-10 lg:-mt-12">
        <div className="overflow-hidden rounded-[26px] border border-white/70 bg-white shadow-[0_36px_80px_-38px_rgba(4,18,31,0.55)]">
          <ul className="grid grid-cols-1 gap-px bg-navy/8 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_ITEMS.map((item) => (
              <li key={item.title} className="group flex items-start gap-4 bg-white px-6 py-7 transition-colors duration-300 hover:bg-pearl lg:px-7 lg:py-9">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] border border-amber/30 bg-amber/[0.08] text-amber transition-all duration-300 group-hover:border-amber group-hover:bg-amber group-hover:text-navy">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[15.5px] font-bold leading-snug tracking-[-0.012em] text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
