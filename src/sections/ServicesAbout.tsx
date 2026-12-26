import { Link } from "@/lib/router";
import { SERVICES, type Service } from "@/data/site";
import { Icon, Img, Parallax, Reveal } from "@/components/primitives";
import { Eyebrow } from "@/components/ui";
import { cn } from "@/utils/cn";

function ServiceBadge({ label, tone }: { label: string; tone: "onImage" | "onLight" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.17em] backdrop-blur-md",
        tone === "onImage"
          ? "border-white/25 bg-navy-deep/45 text-white/90"
          : "border-white/70 bg-white/85 text-navy shadow-[0_6px_18px_-10px_rgba(7,27,45,0.5)]",
      )}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber" />
      {label}
    </span>
  );
}

function ActionRow({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "mt-5 flex items-center justify-between gap-4 border-t pt-4",
        tone === "light" ? "border-white/14" : "border-navy/10",
      )}
    >
      <span className={cn("text-[13px] font-semibold tracking-[0.01em]", tone === "light" ? "text-white" : "text-navy")}>
        Learn More
      </span>
      <span
        className={cn(
          "grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:border-amber group-hover:bg-amber group-hover:text-navy",
          tone === "light" ? "border-white/25 bg-white/10 text-white" : "border-navy/15 bg-white text-navy",
        )}
      >
        <Icon
          name="arrowUpRight"
          className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={2}
        />
      </span>
    </span>
  );
}

function ServiceCard({ service, index, featured = false }: { service: Service; index: number; featured?: boolean }) {
  const number = `0${index + 1}`;

  if (featured) {
    return (
      <Reveal delay={index * 110} className="h-full lg:col-span-5 lg:row-span-2" y={55}>
        <Link
          to={service.href}
          aria-label={`${service.name} — learn more about this service`}
          className="image-zoom group relative flex h-full min-h-[580px] flex-col justify-between overflow-hidden rounded-[30px] bg-navy-deep p-6 shadow-[0_20px_60px_rgba(7,27,45,.14)] sm:p-8 lg:min-h-[650px]"
        >
          <span aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <Img
              name={service.image}
              alt={service.imageAlt}
              className="absolute inset-0 h-full w-full"
              imgClassName="object-cover object-[62%_center]"
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
            <span className="absolute inset-0 bg-[linear-gradient(0deg,rgba(7,27,45,.98)_0%,rgba(7,27,45,.48)_52%,rgba(7,27,45,.08)_100%)]" />
          </span>

          <span className="relative z-10 flex items-start justify-between gap-4">
            <ServiceBadge label={service.badge} tone="onImage" />
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-amber group-hover:bg-amber group-hover:text-navy">
              <Icon name="arrowUpRight" className="h-5 w-5" />
            </span>
          </span>

          <span className="relative z-10">
            <span className="eyebrow text-amber">{number} / CORE SERVICE</span>
            <span className="mt-4 block font-display text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl">{service.name}</span>
            <span className="mt-5 block max-w-md text-sm leading-7 text-white/75">{service.summary}</span>
            <span className="mt-7 inline-flex items-center gap-3 border-b border-white/30 pb-2 text-xs font-bold text-white transition-colors group-hover:border-amber group-hover:text-amber">
              Learn More <Icon name="arrowRight" className="h-4 w-4" />
            </span>
          </span>
        </Link>
      </Reveal>
    );
  }

  return (
    <Reveal delay={100 + index * 100} className="h-full lg:col-span-7" y={55}>
      <Link
        to={service.href}
        aria-label={`${service.name} — learn more about this service`}
        className="glass-light glass-sheen image-zoom group grid h-full overflow-hidden !rounded-[26px] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(7,27,45,.14)] sm:grid-cols-[.85fr_1.15fr]"
      >
        <span className="relative min-h-[220px] overflow-hidden sm:min-h-[280px]">
          <Img
            name={service.image}
            alt={service.imageAlt}
            className="absolute inset-0 h-full w-full"
            imgClassName="object-cover object-center"
            sizes="(min-width: 1024px) 30vw, 100vw"
          />
          <span className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">
            <ServiceBadge label={service.badge} tone="onImage" />
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-white/75">{number} / SERVICE</span>
          </span>
        </span>
        <span className="flex flex-col justify-center p-6 sm:p-7 lg:p-8">
          <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-ocean">{service.category}</span>
          <span className="mt-3 font-display text-[clamp(1.35rem,2vw,1.75rem)] font-bold leading-tight tracking-[-0.025em] text-navy">{service.name}</span>
          <span className="mt-4 text-[13px] leading-6 text-muted">{service.summary}</span>
          <ActionRow tone="dark" />
        </span>
      </Link>
    </Reveal>
  );
}

/** Section 03 — three service cards, each with its own card treatment. */
export function ServicesSection() {
  return (
    <section id="services" className="relative scroll-mt-24 overflow-hidden bg-pearl py-[clamp(5rem,8vw,8.5rem)]">
      <div
        aria-hidden="true"
        className="bg-blueprint-light pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(180deg,transparent_0%,black_16%,black_72%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 h-[26rem] w-[26rem] rounded-full bg-ocean/[0.08] blur-[110px]"
      />

      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Our Services</Eyebrow>
            <h2 className="h-display mt-5 max-w-[16ch] text-navy">
              Logistics Solutions <span className="text-ocean">Built Around Your Cargo</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pb-1" delay={110}>
            <p className="body-lead max-w-xl text-muted">
              From customs documentation to final cargo transportation, Victory Clearing Agency helps businesses and
              individuals navigate their logistics requirements with confidence.
            </p>
            <Link
              to="/services"
              className="group mt-5 inline-flex items-center gap-2.5 text-[13.5px] font-semibold text-navy transition-colors duration-300 hover:text-ocean-deep"
            >
              View all services
              <span className="grid h-7 w-7 place-items-center rounded-full border border-navy/15 transition-all duration-300 group-hover:border-amber group-hover:bg-amber group-hover:text-navy">
                <Icon name="arrowRight" className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:grid-rows-2 lg:gap-6">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} featured={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Section 04 — split-screen editorial introduction with layered photography. */
export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden bg-white py-[clamp(5rem,8vw,8.5rem)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-[28rem] w-[28rem] rounded-full bg-ocean/[0.06] blur-[120px]"
      />

      <div className="shell relative grid items-center gap-16 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-[540px] lg:mx-0">
            <Reveal variant="mask">
              <Parallax
                strength={14}
                className="aspect-[4/5] rounded-[32px] border border-navy/5 shadow-[0_44px_96px_-44px_rgba(7,27,45,0.55)]"
              >
                <Img
                  name="containers-aerial"
                  alt="Aerial view of a container terminal with neat stacks of shipping containers, cranes and a docked vessel."
                  className="h-full w-full"
                  sizes="(min-width: 1024px) 44vw, 100vw"
                />
              </Parallax>
            </Reveal>

            <div className="absolute -bottom-12 right-0 w-[54%] rounded-[24px] border-[6px] border-white bg-white shadow-[0_32px_64px_-26px_rgba(7,27,45,0.5)] sm:-right-5 lg:-right-10">
              <div className="aspect-[4/3] overflow-hidden rounded-[18px]">
                <Img
                  name="roads-trucks"
                  alt="Heavy-duty trucks travelling along a highway through forested hills in warm evening light."
                  className="h-full w-full"
                  imgClassName="object-cover"
                  sizes="(min-width: 1024px) 24vw, 50vw"
                />
              </div>
            </div>

            <div className="glass-light absolute -left-2 top-6 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-left-5 lg:-left-7">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-navy text-amber">
                <Icon name="pin" className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-display text-[12.5px] font-bold leading-tight tracking-[-0.01em] text-navy">
                  Kigali &amp; Rusumo Border
                </span>
                <span className="mt-0.5 block text-[11px] font-medium tracking-[0.05em] text-muted">
                  Rwanda · Available 24/7
                </span>
              </span>
            </div>

            <span
              aria-hidden="true"
              className="absolute -top-5 right-8 h-16 w-16 rounded-tr-[22px] border-r-2 border-t-2 border-amber/80"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-2">
          <Reveal>
            <Eyebrow>About Our Agency</Eyebrow>
            <h2 className="h-display mt-5 text-navy">
              Your Partner in <span className="text-ocean">Cargo Movement</span>
            </h2>
          </Reveal>

          <Reveal delay={90}>
            <p className="body-lead mt-6 max-w-xl text-ink/80">
              Victory Clearing Agency supports businesses and individuals with customs clearance, freight forwarding and
              cargo transportation. Operating in Kigali and at Rusumo Border, we help customers coordinate their cargo
              movement from the port of loading to the final destination.
            </p>
            <p className="mt-4 max-w-xl text-[15.5px] leading-[1.8] text-muted">
              Every shipment starts with a conversation. We listen to what you need to move, where it is coming from and
              where it has to go, then help you organise the clearance, forwarding and transport steps that follow.
            </p>
          </Reveal>

          <Reveal delay={160}>
            <dl className="mt-8 grid border-y border-navy/8 sm:grid-cols-3 sm:divide-x sm:divide-navy/8">
              <div className="py-4 sm:pr-4">
                <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Based in</dt>
                <dd className="mt-1.5 font-display text-[13.5px] font-bold leading-snug text-navy">
                  Kigali &amp; Rusumo Border
                </dd>
              </div>
              <div className="border-t border-navy/8 py-4 sm:border-t-0 sm:px-4">
                <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Services</dt>
                <dd className="mt-1.5 font-display text-[13.5px] font-bold leading-snug text-navy">
                  Clearance · Forwarding · Transport
                </dd>
              </div>
              <div className="border-t border-navy/8 py-4 sm:border-t-0 sm:pl-4">
                <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Hours</dt>
                <dd className="mt-1.5 font-display text-[13.5px] font-bold leading-snug text-navy">
                  24/7, Monday to Sunday
                </dd>
              </div>
            </dl>

            <Link to="/about" className="btn btn-navy mt-8">
              Learn More About Us
              <span className="btn-arrow">
                <Icon name="arrowRight" className="h-[17px] w-[17px]" strokeWidth={2} />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
