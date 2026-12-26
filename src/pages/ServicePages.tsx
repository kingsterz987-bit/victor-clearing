import { Link } from "@/lib/router";
import { PAGE_META, SERVICES, SITE, whatsappUrl, type Service } from "@/data/site";
import { breadcrumbSchema, itemListSchema, serviceSchema } from "@/lib/schema";
import { useSeo } from "@/lib/seo";
import { Icon, Img, Reveal } from "@/components/primitives";
import { CtaBand, PageHero } from "@/components/PageShell";
import { Eyebrow } from "@/components/ui";
import { cn } from "@/utils/cn";

const CTA_IMAGES: Record<Service["slug"], { image: string; imageAlt: string }> = {
  "customs-clearance": {
    image: "warehouse-interior",
    imageAlt: "Interior of a busy logistics warehouse with palletised goods and a forklift.",
  },
  "freight-forwarding": {
    image: "container-stacks",
    imageAlt: "Stacks of colourful shipping containers and a reach stacker at a container yard under a blue sky.",
  },
  "cargo-transportation": {
    image: "roads-trucks",
    imageAlt: "Heavy-duty trucks travelling along a highway through forested hills in warm evening light.",
  },
};

/* ------------------------------------------------------------------ */
/* Services index                                                     */
/* ------------------------------------------------------------------ */

export function ServicesPage() {
  useSeo({
    title: PAGE_META.services.title,
    description: PAGE_META.services.description,
    path: "/services",
    image: PAGE_META.services.image,
    jsonLd: [
      itemListSchema(),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            Logistics Solutions <span className="text-amber">Built Around Your Cargo</span>
          </>
        }
        description="From customs documentation to final cargo transportation, Victory Clearing Agency helps businesses and individuals navigate their logistics requirements with confidence."
        image="port-aerial"
        imageAlt="Aerial view of a busy container port with stacks of shipping containers, a reach stacker and a container ship at berth."
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/contact#quote" className="btn btn-primary btn-lg">
            Request a Quote
            <span className="btn-arrow">
              <Icon name="arrowUpRight" className="btn-arrow-up h-[18px] w-[18px]" strokeWidth={2} />
            </span>
          </Link>
          <Link to="/contact" className="btn btn-glass btn-lg">
            Contact Our Team
            <span className="btn-arrow">
              <Icon name="arrowRight" className="h-[18px] w-[18px]" strokeWidth={2} />
            </span>
          </Link>
        </div>
      </PageHero>

      <section className="relative overflow-hidden bg-pearl pb-[clamp(4.5rem,7vw,7rem)] pt-9 sm:pt-11">
        <div
          aria-hidden="true"
          className="bg-blueprint-light pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(180deg,transparent_0%,black_18%,black_72%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-40 h-[26rem] w-[26rem] rounded-full bg-ocean/[0.08] blur-[120px]"
        />

        <div className="shell relative">
          {/* In-page service index */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5 border-b border-navy/8 pb-8 text-[12.5px]">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Jump to</span>
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services#${service.slug}`}
                className="rounded-full border border-navy/10 bg-white px-4 py-2 font-medium text-navy/80 transition-colors duration-300 hover:border-amber hover:bg-amber hover:text-navy"
              >
                {service.name}
              </Link>
            ))}
            <span className="ml-auto hidden text-muted lg:inline">
              Need help choosing?{" "}
              <Link
                to="/contact#quote"
                className="font-semibold text-navy underline decoration-amber decoration-2 underline-offset-4"
              >
                Tell us about your cargo
              </Link>
            </span>
          </div>

          <div className="mt-14 grid gap-16 lg:mt-20 lg:gap-24">
            {SERVICES.map((service, index) => (
              <article
                key={service.slug}
                id={service.slug}
                className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-12 lg:gap-14"
              >
                <Reveal variant="mask" className={cn("lg:col-span-6", index % 2 === 1 && "lg:order-2")}>
                  <div className="relative">
                    <div className="aspect-[4/3] overflow-hidden rounded-[30px] border border-navy/5 shadow-[0_36px_80px_-40px_rgba(7,27,45,0.5)]">
                      <Img
                        name={service.image}
                        alt={service.imageAlt}
                        className="h-full w-full"
                        imgClassName={cn(
                          "object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)]",
                          service.slug === "customs-clearance" ? "object-[62%_center]" : "object-center",
                        )}
                        sizes="(min-width: 1024px) 46vw, 100vw"
                      />
                    </div>
                    <div className="glass-light absolute left-5 top-5 flex items-center gap-2.5 rounded-full px-3.5 py-2">
                      <span className="font-display text-[11px] font-bold tracking-[0.18em] text-navy/65">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true" className="h-3 w-px bg-navy/15" />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-navy">
                        {service.badge}
                      </span>
                    </div>
                  </div>
                </Reveal>

                <div className={cn("lg:col-span-6", index % 2 === 1 && "lg:order-1")}>
                  <Reveal>
                    <Eyebrow>Service 0{index + 1}</Eyebrow>
                    <h2 className="mt-4 font-display text-[clamp(1.95rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.032em] text-navy">
                      {service.name}
                    </h2>
                    <p className="body-lead mt-4 max-w-xl text-muted">{service.summary}</p>

                    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                      {service.support.map((item) => (
                        <li key={item.title} className="flex items-start gap-3">
                          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-[11px] border border-amber/30 bg-white text-amber">
                            <Icon name={item.icon} className="h-4 w-4" />
                          </span>
                          <span className="font-display text-[13.5px] font-bold leading-snug tracking-[-0.01em] text-navy">
                            {item.title}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link to={service.href} className="btn btn-navy">
                        Explore {service.name}
                        <span className="btn-arrow">
                          <Icon name="arrowRight" className="h-[17px] w-[17px]" strokeWidth={2} />
                        </span>
                      </Link>
                      <Link to={`/contact?service=${service.slug}#quote`} className="btn btn-outline">
                        Request a Quote
                        <span className="btn-arrow">
                          <Icon name="arrowUpRight" className="btn-arrow-up h-4 w-4" strokeWidth={2} />
                        </span>
                      </Link>
                    </div>
                  </Reveal>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Not Sure Where to Start?"
        title={
          <>
            Tell Us About <span className="text-amber">Your Cargo.</span>
          </>
        }
        text="Share what you need to move and where it needs to go. We will help you identify the right service and discuss the next steps."
        image="container-stacks"
        imageAlt="Stacks of colourful shipping containers and a reach stacker at a container yard under a blue sky."
        primary={{ label: "Request a Quote", to: "/contact#quote" }}
        secondary={{
          label: "WhatsApp Our Team",
          href: whatsappUrl("Hello Victory Clearing Agency, I need help choosing a logistics service for my cargo."),
        }}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Service detail                                                     */
/* ------------------------------------------------------------------ */

export function ServiceDetailPage({ service }: { service: Service }) {
  const others = SERVICES.filter((item) => item.slug !== service.slug);
  const cta = CTA_IMAGES[service.slug];
  const quoteLink = `/contact?service=${service.slug}#quote`;
  const whatsappMessage = `Hello Victory Clearing Agency, I would like to ask about ${service.name.toLowerCase()}.`;

  useSeo({
    title: service.pageTitle,
    description: service.pageDescription,
    path: `/services/${service.slug}`,
    image: `/images/${service.image}-1600.webp`,
    jsonLd: [
      serviceSchema(service),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.name, path: service.href },
      ]),
    ],
  });

  return (
    <>
      <PageHero
        eyebrow={`Services · ${service.name}`}
        title={service.heroHeading}
        description={service.heroDescription}
        image={service.heroImage}
        imageAlt={service.heroImageAlt}
        crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: service.name }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to={quoteLink} className="btn btn-primary btn-lg">
            Request a Quote
            <span className="btn-arrow">
              <Icon name="arrowUpRight" className="btn-arrow-up h-[18px] w-[18px]" strokeWidth={2} />
            </span>
          </Link>
          <Link to="/contact" className="btn btn-glass btn-lg">
            Contact Our Team
            <span className="btn-arrow">
              <Icon name="arrowRight" className="h-[18px] w-[18px]" strokeWidth={2} />
            </span>
          </Link>
        </div>
      </PageHero>

      <section className="relative overflow-hidden bg-white py-[clamp(4.75rem,7.5vw,8rem)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-10 h-[26rem] w-[26rem] rounded-full bg-ocean/[0.06] blur-[120px]"
        />

        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow>Overview</Eyebrow>
              <h2 className="h-display mt-5 max-w-[18ch] text-navy">
                {service.name} <span className="text-ocean">with Victory</span>
              </h2>
              <p className="body-lead mt-6 max-w-2xl text-ink/80">{service.intro[0]}</p>
              <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.8] text-muted">{service.intro[1]}</p>
            </Reveal>

            <Reveal delay={80} className="mt-11">
              <h3 className="h-sub text-navy">How we can support you</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {service.support.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-[24px] border border-navy/8 bg-white p-6 shadow-[0_22px_56px_-40px_rgba(7,27,45,0.45)] transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:border-ocean/25 hover:shadow-[0_30px_70px_-40px_rgba(7,27,45,0.45)]"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-[13px] border border-amber/30 bg-amber/[0.08] text-amber">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <h4 className="mt-4 font-display text-[17px] font-bold leading-snug tracking-[-0.015em] text-navy">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-[13.5px] leading-[1.78] text-muted">{item.text}</p>
                  </article>
                ))}
              </div>
            </Reveal>

            <Reveal delay={80} className="mt-10">
              <div className="rounded-[26px] bg-pearl p-6 sm:p-8">
                <h3 className="h-sub text-navy">What to share with us</h3>
                <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted">
                  A few details about your shipment help us respond with something useful. Share what you know — we can
                  fill in the rest together.
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.share.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-[1.7] text-navy/80">
                      <Icon name="check" className="mt-1 h-3.5 w-3.5 shrink-0 text-amber-deep" strokeWidth={2.2} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={80} className="mt-10">
              <div className="flex flex-col gap-5 rounded-[26px] border border-navy/8 p-6 sm:flex-row sm:items-start sm:p-7">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-navy text-amber">
                  <Icon name="shield" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="h-sub text-navy">A note on your shipment</h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.8] text-muted">{service.note}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80} className="mt-10">
              <h3 className="h-sub text-navy">Who we work with</h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {service.audience.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-navy/10 bg-pearl px-4 py-2 text-[12.5px] font-medium text-navy/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Sticky sidebar */}
          <aside className="lg:col-span-4">
            <div className="grid gap-5 lg:sticky lg:top-28">
              <Reveal variant="fade" delay={100}>
                <div className="rounded-[28px] border border-navy/8 bg-pearl p-6 sm:p-7">
                  <Eyebrow>Talk to Our Team</Eyebrow>
                  <h3 className="mt-4 font-display text-[1.3rem] font-bold leading-tight tracking-[-0.025em] text-navy">
                    Discuss your {service.name.toLowerCase()} requirements
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.75] text-muted">
                    Tell us about your cargo and we will contact you to discuss the next steps. We are available 24
                    hours a day, Monday to Sunday.
                  </p>

                  <div className="mt-5 grid gap-2.5">
                    <Link to={quoteLink} className="btn btn-primary btn-sm w-full">
                      Request a Quote
                      <span className="btn-arrow">
                        <Icon name="arrowUpRight" className="btn-arrow-up h-4 w-4" strokeWidth={2} />
                      </span>
                    </Link>
                    <a
                      href={whatsappUrl(whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-navy btn-sm w-full"
                    >
                      <Icon name="chat" className="h-4 w-4" />
                      WhatsApp Our Team
                    </a>
                  </div>

                  <ul className="mt-5 grid gap-3 border-t border-navy/8 pt-5 text-[13px]">
                    <li>
                      <a
                        href={SITE.phoneHref}
                        className="inline-flex items-center gap-2.5 font-medium text-navy/80 transition-colors duration-300 hover:text-ocean-deep"
                      >
                        <Icon name="phone" className="h-4 w-4 text-amber-deep" />
                        {SITE.phoneDisplay}
                      </a>
                    </li>
                    <li>
                      <a
                        href={SITE.emailHref}
                        className="inline-flex items-start gap-2.5 break-all font-medium text-navy/80 transition-colors duration-300 hover:text-ocean-deep"
                      >
                        <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-amber-deep" />
                        <span className="min-w-0 break-all">{SITE.email}</span>
                      </a>
                    </li>
                    <li className="inline-flex items-start gap-2.5 font-medium text-navy/80">
                      <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-amber-deep" />
                      24 hours a day, Monday to Sunday
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal variant="fade" delay={160}>
                <figure className="overflow-hidden rounded-[26px] border border-navy/8 bg-white">
                  <div className="aspect-[4/3] overflow-hidden">
                    <Img
                      name={service.image}
                      alt={service.imageAlt}
                      className="h-full w-full"
                      sizes="(min-width: 1024px) 30vw, 100vw"
                    />
                  </div>
                  <figcaption className="px-5 py-4 text-[11.5px] leading-relaxed text-muted">
                    Illustrative image — international freight and logistics operations, not a Victory-owned facility.
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      {/* Other services */}
      <section className="relative overflow-hidden bg-pearl py-[clamp(4.5rem,7vw,7rem)]">
        <div
          aria-hidden="true"
          className="bg-blueprint-light pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(180deg,transparent_0%,black_22%,transparent_100%)]"
        />
        <div className="shell relative">
          <Reveal>
            <Eyebrow>Other Services</Eyebrow>
            <h2 className="h-display mt-5 max-w-[18ch] text-navy">
              Other Ways We Can <span className="text-ocean">Help Your Cargo</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {others.map((other, index) => (
              <Reveal key={other.slug} delay={index * 100} className="h-full">
                <Link
                  to={other.href}
                  aria-label={`${other.name} — learn more about this service`}
                  className="group relative flex h-full min-h-[17rem] flex-col justify-end overflow-hidden rounded-[28px] border border-white/15 bg-navy-deep p-3 shadow-[0_34px_80px_-38px_rgba(7,27,45,0.6)] transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 hover:border-amber/45 hover:shadow-[0_48px_100px_-38px_rgba(7,27,45,0.65)]"
                >
                  <span aria-hidden="true" className="absolute inset-0">
                    <Img
                      name={other.image}
                      alt={other.imageAlt}
                      className="absolute inset-0 h-full w-full"
                      imgClassName="object-cover object-center transition-transform duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                      sizes="(min-width: 768px) 48vw, 100vw"
                    />
                    <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,18,31,0.05)_0%,rgba(4,18,31,0.5)_55%,rgba(4,18,31,0.92)_100%)]" />
                  </span>

                  <span className="glass-hero relative block rounded-[22px] p-5 sm:p-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber">{other.badge}</span>
                    <h3 className="mt-2 font-display text-[1.35rem] font-bold tracking-[-0.025em] text-white">
                      {other.name}
                    </h3>
                    <span className="mt-2 block max-w-lg text-[13.5px] leading-relaxed text-white/70">
                      {other.summary}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-2 text-[12.5px] font-semibold text-white">
                      Learn more
                      <Icon
                        name="arrowUpRight"
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={2}
                      />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Next Step"
        title={
          <>
            Let&rsquo;s Get Your <span className="text-amber">Cargo Moving.</span>
          </>
        }
        text="Share a few details about your shipment and our team will discuss the next steps with you."
        image={cta.image}
        imageAlt={cta.imageAlt}
        primary={{ label: "Request a Quote", to: quoteLink }}
        secondary={{ label: "WhatsApp Our Team", href: whatsappUrl(whatsappMessage) }}
      />
    </>
  );
}
