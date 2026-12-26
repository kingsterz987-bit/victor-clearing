import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Link } from "@/lib/router";
import { LOCATIONS, SITE, TESTIMONIAL_SLIDES, mailtoUrl, whatsappUrl } from "@/data/site";
import { RWA_MARKERS, RWA_PATH, RWA_VIEWBOX } from "@/data/rwanda";
import { Icon, Img, Reveal } from "@/components/primitives";
import { Eyebrow } from "@/components/ui";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/* Illustrative map of Rwanda                                         */
/* ------------------------------------------------------------------ */

export function RwandaMap() {
  const { kigali, rusumo } = RWA_MARKERS;

  return (
    <svg
      viewBox={RWA_VIEWBOX}
      role="img"
      aria-labelledby="rwa-map-title rwa-map-desc"
      className="h-auto w-full"
    >
      <title id="rwa-map-title">Illustrative map of Rwanda showing Kigali and Rusumo Border</title>
      <desc id="rwa-map-desc">
        A stylised outline of Rwanda. Kigali is marked in the centre of the country and Rusumo Border on the
        south-eastern edge. The map is illustrative and not to scale.
      </desc>

      <defs>
        <linearGradient id="rwa-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1463A5" stopOpacity="0.55" />
          <stop offset="1" stopColor="#0B3554" stopOpacity="0.3" />
        </linearGradient>
        <pattern id="rwa-dots" width="13" height="13" patternUnits="userSpaceOnUse">
          <circle cx="1.6" cy="1.6" r="1" fill="rgba(255,255,255,0.16)" />
        </pattern>
      </defs>

      {/* chart grid */}
      <g stroke="rgba(255,255,255,0.07)" strokeWidth="1">
        {[80, 180, 280, 380, 480].map((y) => (
          <line key={`h${y}`} x1="20" y1={y} x2="500" y2={y} />
        ))}
        {[90, 190, 290, 390, 490].map((x) => (
          <line key={`v${x}`} x1={x} y1="24" x2={x} y2="536" />
        ))}
      </g>

      {/* soft depth copy of the outline */}
      <path d={RWA_PATH} transform="translate(7 11)" fill="rgba(2,12,22,0.55)" />
      <path d={RWA_PATH} fill="url(#rwa-fill)" stroke="#8FC7F2" strokeOpacity="0.6" strokeWidth="1.6" strokeLinejoin="round" />
      <path d={RWA_PATH} fill="url(#rwa-dots)" />

      {/* Kigali */}
      <g>
        <circle
          cx={kigali.x}
          cy={kigali.y}
          r="15"
          fill="rgba(245,163,59,0.18)"
          className="ping-soft"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
        <circle cx={kigali.x} cy={kigali.y} r="6.5" fill="#F5A33B" stroke="#071B2D" strokeWidth="2.6" />
        <text
          x={kigali.x + 17}
          y={kigali.y - 1}
          fontFamily="Manrope, sans-serif"
          fontWeight="700"
          fontSize="18"
          letterSpacing="-0.3"
          fill="#FFFFFF"
        >
          Kigali
        </text>
        <text
          x={kigali.x + 17}
          y={kigali.y + 16}
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="11"
          fill="rgba(255,255,255,0.6)"
          className="hidden sm:block"
        >
          Corporate &amp; customer enquiries
        </text>
      </g>

      {/* Rusumo Border */}
      <g>
        <circle cx={rusumo.x} cy={rusumo.y} r="5.5" fill="#FFD9A0" stroke="#071B2D" strokeWidth="2.4" />
        <text
          x={rusumo.x - 14}
          y={rusumo.y + 1}
          textAnchor="end"
          fontFamily="Manrope, sans-serif"
          fontWeight="700"
          fontSize="18"
          letterSpacing="-0.3"
          fill="#FFFFFF"
        >
          Rusumo Border
        </text>
        <text
          x={rusumo.x - 14}
          y={rusumo.y + 18}
          textAnchor="end"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="11"
          fill="rgba(255,255,255,0.6)"
          className="hidden sm:block"
        >
          Border-area clearance &amp; coordination
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Section 07 — Our Locations                                         */
/* ------------------------------------------------------------------ */

export function LocationsSection() {
  return (
    <section
      id="locations"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[linear-gradient(160deg,#04121f_0%,#071b2d_46%,#0b3550_100%)] py-[clamp(5rem,8vw,8.5rem)] text-white"
    >
      <div
        aria-hidden="true"
        className="bg-blueprint pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(95%_85%_at_55%_45%,black_0%,transparent_100%)]"
      />
      <svg
        aria-hidden="true"
        viewBox={RWA_VIEWBOX}
        className="pointer-events-none absolute -top-6 right-[-10%] hidden h-auto w-[58%] opacity-[0.08] lg:block"
      >
        <path d={RWA_PATH} fill="none" stroke="#8FC7F2" strokeWidth="2" />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-ocean/30 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[-6rem] h-[26rem] w-[26rem] rounded-full bg-amber/[0.12] blur-[130px]"
      />

      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <Eyebrow tone="onDark">Our Presence</Eyebrow>
            <h2 className="h-display mt-5 max-w-[15ch] text-white">
              Serving Customers in <span className="text-amber">Rwanda</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pb-1" delay={110}>
            <p className="body-lead max-w-xl text-white/68">
              From our customer enquiry location in Kigali to our presence at Rusumo Border, we stay close to where
              your cargo moves — and we are reachable at any hour.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Map panel */}
          <Reveal variant="mask" className="lg:col-span-5">
            <div className="glass-dark relative h-full overflow-hidden rounded-[30px] p-5 sm:p-7">
              <span aria-hidden="true" className="bg-blueprint pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative flex items-center justify-between gap-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/45">
                  Rwanda · Kigali &amp; Rusumo Border
                </p>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.05] text-amber">
                  <Icon name="compass" className="h-4 w-4" />
                </span>
              </div>

              <div className="relative mt-1 sm:mt-2">
                <RwandaMap />
              </div>

              <div className="relative mt-2 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[16rem] text-[11.5px] leading-relaxed text-white/45">
                  Illustrative map, not to scale. No street addresses are shown.
                </p>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-white transition-colors duration-300 hover:text-amber"
                >
                  <Icon name="phone" className="h-4 w-4 shrink-0 text-amber" />
                  {SITE.phoneDisplay}
                </a>
              </div>
            </div>
          </Reveal>

          {/* Location cards */}
          <div className="grid gap-5 lg:col-span-7">
            {LOCATIONS.map((location, index) => {
              const isKigali = location.id === "kigali";
              const whatsappMessage = isKigali
                ? "Hello Victory Clearing Agency, I would like to ask about customs clearance and cargo movement from Kigali."
                : "Hello Victory Clearing Agency, I would like to discuss customs clearance and cargo coordination at Rusumo Border.";
              return (
                <Reveal key={location.id} delay={index * 120} className="h-full">
                  <article className="glass-dark group relative flex h-full flex-col overflow-hidden rounded-[28px] p-6 transition-[transform,border-color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:border-amber/35 sm:p-8">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full bg-amber/10 blur-3xl"
                    />

                    <div className="relative flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[15px] border border-amber/35 bg-amber/12 text-amber">
                          <Icon name="pin" className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-amber/90">
                            {location.role}
                          </p>
                          <h3 className="mt-1.5 font-display text-[clamp(1.3rem,2vw,1.6rem)] font-bold tracking-[-0.025em] text-white">
                            {location.name}
                          </h3>
                        </div>
                      </div>
                      <span className="hidden font-display text-[11px] font-bold tracking-[0.22em] text-white/25 sm:block">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="relative mt-5 max-w-xl text-[14px] leading-[1.8] text-white/68">{location.description}</p>

                    <ul className="relative mt-5 grid gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-3 sm:gap-4">
                      {location.support.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[12.5px] leading-snug text-white/75">
                          <Icon name="check" className="mt-px h-3.5 w-3.5 shrink-0 text-amber" strokeWidth={2} />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="relative mt-6 flex flex-wrap items-center gap-3">
                      <Link to="/contact" className="btn btn-primary btn-sm">
                        Contact Our Team
                        <span className="btn-arrow">
                          <Icon name="arrowUpRight" className="btn-arrow-up h-4 w-4" strokeWidth={2} />
                        </span>
                      </Link>
                      <a
                        href={whatsappUrl(whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-glass btn-sm"
                      >
                        <Icon name="chat" className="h-4 w-4" />
                        WhatsApp
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 08 — Customer testimonials                                 */
/* ------------------------------------------------------------------ */

export function TestimonialsSection() {
  const count = TESTIMONIAL_SLIDES.length;
  const [index, setIndex] = useState(0);
  const swipeStart = useRef<{ x: number; y: number; pointerId: number } | null>(null);

  const go = (next: number) => setIndex((next + count) % count);
  const startSwipe = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") return;
    swipeStart.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  };
  const endSwipe = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || event.pointerId !== start.pointerId) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaY) < 48 || Math.abs(deltaY) <= Math.abs(deltaX) * 1.2) return;

    go(index + (deltaY < 0 ? 1 : -1));
  };

  return (
    <section
      id="feedback"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f2f7fb_50%,#e9f1f7_100%)] py-[clamp(5rem,8vw,8.5rem)]"
    >
      <div
        aria-hidden="true"
        className="bg-blueprint-light pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(180deg,transparent_0%,black_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-[26rem] w-[26rem] rounded-full bg-ocean/[0.07] blur-[110px]"
      />

      <div className="shell relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Eyebrow className="justify-center">Customer Feedback</Eyebrow>
            <h2 className="h-display mt-5 text-navy">
              What Our <span className="text-ocean">Customers Say</span>
            </h2>
            <p className="body-lead mx-auto mt-5 max-w-2xl text-muted">
              Hear from customers about their experiences with customs clearance, cargo transportation and logistics
              coordination.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Carousel */}
          <Reveal variant="fade" className="lg:col-span-7">
            <div
              className="glass-light relative h-full touch-pan-x overflow-hidden rounded-[30px] p-6 sm:p-9 lg:p-10"
              onPointerDown={startSwipe}
              onPointerUp={endSwipe}
              onPointerCancel={() => {
                swipeStart.current = null;
              }}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-[15px] bg-navy text-amber">
                  <Icon name="quote" className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-amber/35 bg-amber/[0.1] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-deep">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber" />
                  Customer review
                </span>
              </div>

              <div className="mt-7 overflow-hidden" aria-live="polite">
                <div className="ts-track flex" style={{ transform: `translateX(-${index * 100}%)` }}>
                  {TESTIMONIAL_SLIDES.map((slide, slideIndex) => (
                    <div
                      key={slide.title}
                      className="w-full min-w-full shrink-0"
                      aria-hidden={slideIndex === index ? undefined : true}
                    >
                      <figure>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-deep">{slide.tag}</p>
                        <figcaption className="mt-3 font-display text-[clamp(1.35rem,2.2vw,1.75rem)] font-bold leading-[1.2] tracking-[-0.025em] text-navy">
                          {slide.title}
                        </figcaption>
                        <blockquote className="mt-4 max-w-xl text-[15.5px] leading-[1.85] text-ink/75">
                          {slide.text}
                        </blockquote>
                        <div className="mt-6 border-t border-navy/8 pt-5">
                          <p className="font-display text-sm font-bold text-navy">{slide.author}</p>
                          <p className="mt-1 text-xs font-medium text-muted">{slide.role}</p>
                        </div>
                      </figure>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-4 border-t border-navy/8 pt-6 sm:flex sm:justify-between sm:gap-4">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label="Show previous customer review"
                    onClick={() => go(index - 1)}
                    className="grid h-11 w-11 place-items-center rounded-full border border-navy/12 bg-white text-navy transition-all duration-300 hover:border-navy hover:bg-navy hover:text-white"
                  >
                    <Icon name="chevronLeft" className="h-4 w-4" strokeWidth={2} />
                  </button>
                  <button
                    type="button"
                    aria-label="Show next customer review"
                    onClick={() => go(index + 1)}
                    className="grid h-11 w-11 place-items-center rounded-full border border-navy/12 bg-white text-navy transition-all duration-300 hover:border-navy hover:bg-navy hover:text-white"
                  >
                    <Icon name="chevronRight" className="h-4 w-4" strokeWidth={2} />
                  </button>
                </div>

                <div
                  role="group"
                  aria-label="Choose a customer review"
                  className="col-span-2 row-start-2 flex items-center justify-self-center gap-2 sm:col-span-1 sm:row-auto sm:justify-self-auto"
                >
                  {TESTIMONIAL_SLIDES.map((slide, slideIndex) => (
                    <button
                      key={slide.title}
                      type="button"
                      aria-label={`Show customer review ${slideIndex + 1} of ${count}`}
                      aria-current={slideIndex === index ? "true" : undefined}
                      onClick={() => go(slideIndex)}
                      className={cn(
                        "h-2 rounded-full transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
                        slideIndex === index ? "w-7 bg-amber" : "w-2 bg-navy/20 hover:bg-navy/40",
                      )}
                    />
                  ))}
                </div>

                <p
                  aria-hidden="true"
                  className="col-start-2 row-start-1 justify-self-end font-display text-[12px] font-bold tracking-[0.18em] text-navy/40 sm:col-start-auto sm:row-start-auto sm:justify-self-auto"
                >
                  0{index + 1} / 0{count}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Feedback invitation */}
          <Reveal variant="fade" delay={120} className="lg:col-span-5">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[30px] bg-navy-deep p-7 text-white sm:p-8">
              <span aria-hidden="true" className="absolute inset-0">
                <Img
                  name="cranes-dusk"
                  alt=""
                  className="absolute inset-0 h-full w-full"
                  imgClassName="object-cover object-center opacity-35"
                  sizes="(min-width: 1024px) 38vw, 100vw"
                />
                <span className="absolute inset-0 bg-[linear-gradient(160deg,rgba(4,18,31,0.94)_0%,rgba(7,27,45,0.82)_55%,rgba(11,53,84,0.72)_100%)]" />
              </span>

              <div className="relative">
                <Eyebrow tone="onDark">Customer Experiences</Eyebrow>
                <h3 className="mt-5 font-display text-[clamp(1.5rem,2.4vw,1.95rem)] font-bold leading-[1.15] tracking-[-0.03em] text-white">
                  Built on clear communication.
                </h3>
                <ul className="mt-6 space-y-4">
                  {[
                    "Support with customs clearance and cargo documentation.",
                    "Coordination for cargo transportation from port to destination.",
                    "Responsive communication throughout the process.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[14px] leading-[1.75] text-white/75">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-amber/35 bg-amber/10 text-amber">
                        <Icon name="check" className="h-3 w-3" strokeWidth={2.4} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-auto pt-8">
                <a
                  href={mailtoUrl("Feedback about Victory Clearing Agency", "Hello Victory Clearing Agency team,%0D%0A%0D%0AI would like to share feedback about your service:%0D%0A%0D%0A")}
                  className="btn btn-primary btn-sm"
                >
                  Share your feedback
                  <span className="btn-arrow">
                    <Icon name="mail" className="h-4 w-4" />
                  </span>
                </a>
                <p className="mt-4 text-[12px] leading-relaxed text-white/45">
                  Have you worked with our team? Share your experience with us.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
