import { useEffect, useRef, useState } from "react";
import { Icon, Img } from "@/components/primitives";

const JOURNEY_STAGES = [
  {
    title: "Port of loading",
    image: "port-aerial",
    alt: "Aerial view of a commercial cargo port and shipping containers.",
    heading: "Starting at the port.",
    description:
      "We begin by understanding your cargo, its origin and destination, and the service you need.",
  },
  {
    title: "Customs clearance",
    image: "service-customs",
    alt: "Customs clearance and cargo documentation being reviewed.",
    heading: "Clearance, carefully coordinated.",
    description:
      "Get support with customs procedures and the documentation relevant to your shipment.",
  },
  {
    title: "Cargo transport",
    image: "road-horizon",
    alt: "Freight trucks travelling along a highway toward their destination.",
    heading: "Moving cargo onward.",
    description:
      "Transportation is coordinated around your route and agreed requirements, keeping the next leg connected.",
  },
  {
    title: "Final destination",
    image: "warehouse-interior",
    alt: "Cargo prepared for handling at a destination warehouse.",
    heading: "Toward your destination.",
    description:
      "We coordinate the final stage with you, so the destination and handover expectations are clear.",
  },
] as const;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function CargoJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const copyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const routeFillRef = useRef<HTMLDivElement>(null);
  const routeMarkerRef = useRef<HTMLSpanElement>(null);
  const stepRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stepLabelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduceMotion(media.matches);
    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    let frame = 0;
    const updateJourney = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const section = sectionRef.current;
        const routeFill = routeFillRef.current;
        const routeMarker = routeMarkerRef.current;
        if (!section || !routeFill || !routeMarker) return;

        const travelDistance = section.offsetHeight - window.innerHeight;
        const progress = travelDistance > 0
          ? clamp(-section.getBoundingClientRect().top / travelDistance, 0, 1)
          : 0;
        const stagePosition = progress * (JOURNEY_STAGES.length - 1);

        JOURNEY_STAGES.forEach((_, index) => {
          const image = imageRefs.current[index];
          const copy = copyRefs.current[index];
          if (image) {
            const stageProgress = index === 0 ? 1 : clamp(stagePosition - (index - 1), 0, 1);
            image.style.clipPath = index === 0
              ? "inset(0 0 0 0%)"
              : `inset(0 0 0 ${100 - stageProgress * 100}%)`;
            const photo = image.querySelector("picture");
            if (photo) photo.style.transform = `scale(${1.08 - stageProgress * 0.08})`;
          }
          if (copy) {
            copy.style.transform = `translate3d(${(index - stagePosition) * 100}vw, 0, 0)`;
            copy.setAttribute("aria-hidden", String(Math.abs(index - stagePosition) > 0.5));
          }

          const active = stagePosition >= index - 0.35;
          stepRefs.current[index]?.classList.toggle("is-active", active);
          stepLabelRefs.current[index]?.classList.toggle("is-active", active);
        });

        routeFill.style.transform = `scaleX(${progress})`;
        routeMarker.style.left = `${progress * 100}%`;
      });
    };

    updateJourney();
    window.addEventListener("scroll", updateJourney, { passive: true });
    window.addEventListener("resize", updateJourney);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateJourney);
      window.removeEventListener("resize", updateJourney);
    };
  }, [reduceMotion]);

  if (reduceMotion) {
    return (
      <section aria-label="Cargo journey" className="bg-navy-deep py-16 sm:py-20">
        <div className="shell">
          <div className="mb-9 max-w-2xl text-white">
            <p className="eyebrow text-amber">A connected cargo journey</p>
            <h2 className="h-display mt-4">Four steps, clearly coordinated.</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {JOURNEY_STAGES.map((stage, index) => (
              <article
                key={stage.title}
                className="relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[24px] p-6 text-white sm:min-h-[420px] sm:p-8"
              >
                <Img
                  name={stage.image}
                  alt={stage.alt}
                  className="absolute inset-0 h-full w-full"
                  imgClassName="object-cover"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/40 to-transparent" />
                <div className="relative">
                  <p className="eyebrow text-amber">0{index + 1} · {stage.title}</p>
                  <h3 className="h-card mt-4 text-white">{stage.heading}</h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75">{stage.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Scroll through the four cargo journey stages"
      className="relative h-[320vh] bg-navy-deep"
    >
      <div className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden">
        {JOURNEY_STAGES.map((stage, index) => (
          <div
            key={stage.title}
            ref={(element) => { imageRefs.current[index] = element; }}
            aria-hidden="true"
            className="absolute inset-0 will-change-[clip-path]"
            style={{ clipPath: index === 0 ? "inset(0 0 0 0%)" : "inset(0 0 0 100%)" }}
          >
            <Img
              name={stage.image}
              alt=""
              className="h-full w-full"
              imgClassName="cargo-journey-image object-cover"
              sizes="100vw"
            />
          </div>
        ))}
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,27,45,.78),rgba(7,27,45,.16)),linear-gradient(0deg,rgba(7,27,45,.84),transparent_65%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_18%,rgba(143,199,242,.15),transparent_42%)]" />

        <div className="shell absolute inset-x-0 top-24 z-10 flex items-center justify-between sm:top-28">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-navy-deep/35 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/80 backdrop-blur-xl">
            <Icon name="route" className="h-4 w-4 text-amber" />
            A connected cargo journey
          </span>
          <span className="hidden rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-[10px] font-semibold tracking-[0.12em] text-white/55 backdrop-blur-xl sm:inline-flex">
            FOUR CONNECTED STAGES
          </span>
        </div>

        <div className="shell relative z-10 flex h-full flex-col justify-center pb-32 pt-32 text-white sm:pb-36">
          {JOURNEY_STAGES.map((stage, index) => (
            <div
              key={stage.title}
              ref={(element) => { copyRefs.current[index] = element; }}
              className="absolute max-w-3xl pr-5 will-change-transform"
              style={{
                transform: `translate3d(${index * 100}vw, 0, 0)`,
              }}
              aria-hidden={index !== 0}
            >
              <span className="eyebrow text-amber">0{index + 1} · {stage.title}</span>
              <h2 className="h-display mt-6 max-w-[15ch] text-white">{stage.heading}</h2>
              <p className="body-lead mt-6 max-w-lg text-white/75">{stage.description}</p>
            </div>
          ))}
        </div>

        <div className="shell absolute inset-x-0 bottom-7 z-10 sm:bottom-10">
          <div className="rounded-[24px] border border-white/15 bg-navy-deep/45 px-4 py-4 shadow-[0_24px_70px_-32px_rgba(0,0,0,.8)] backdrop-blur-xl sm:px-6 sm:py-5">
            <div className="relative mb-4 h-px bg-white/20">
              <div ref={routeFillRef} className="absolute inset-y-0 left-0 w-full origin-left bg-amber" style={{ transform: "scaleX(0)" }} />
              {JOURNEY_STAGES.map((stage, index) => (
                <span
                  key={stage.title}
                  ref={(element) => { stepRefs.current[index] = element; }}
                  className="journey-step absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${(index / (JOURNEY_STAGES.length - 1)) * 100}%` }}
                >
                  <span className="block h-2.5 w-2.5 rounded-full border border-white/50 bg-navy-deep transition-all duration-300" />
                </span>
              ))}
              <span
                ref={routeMarkerRef}
                aria-hidden="true"
                className="absolute -top-[4px] left-0 h-[9px] w-[9px] rounded-full border-2 border-navy-deep bg-amber shadow-[0_0_18px_rgba(245,163,59,.8)]"
                style={{ left: "0%" }}
              />
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-3 sm:grid-cols-4">
              {JOURNEY_STAGES.map((stage, index) => (
                <span
                  key={stage.title}
                  ref={(element) => { stepLabelRefs.current[index] = element; }}
                  className="journey-step-label font-display text-[9px] font-semibold leading-snug text-white/45 transition-colors duration-300 sm:text-[10px]"
                >
                  <span className="mr-1.5 text-amber/60">0{index + 1}</span>
                  {stage.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
