import type { IconKey } from "@/data/site";
import {
  DEFAULT_WHATSAPP_MESSAGE,
  LOCATIONS,
  PAGE_META,
  PROCESS_STEPS,
  SERVICES,
  SITE,
  whatsappUrl,
} from "@/data/site";
import { Link } from "@/lib/router";
import { breadcrumbSchema } from "@/lib/schema";
import { useSeo } from "@/lib/seo";
import { Icon, Img, Reveal } from "@/components/primitives";
import { CtaBand, PageHero } from "@/components/PageShell";
import { QuoteForm } from "@/components/QuoteForm";
import { Eyebrow } from "@/components/ui";
import { LocationsSection } from "@/sections/LocationsFeedback";

/* ------------------------------------------------------------------ */
/* About Us                                                           */
/* ------------------------------------------------------------------ */

const AUDIENCE = [
  "Importers and exporters",
  "Business owners",
  "Companies importing commercial goods",
  "Freight and logistics customers",
  "Individuals requiring customs clearance",
  "Businesses operating across borders",
];

export function AboutPage() {
  useSeo({
    title: PAGE_META.about.title,
    description: PAGE_META.about.description,
    path: "/about",
    image: "/images/containers-aerial-1600.webp",
    jsonLd: breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
    ]),
  });

  return (
    <>
      <PageHero
        eyebrow="About Our Agency"
        title={
          <>
            Your Partner in <span className="text-amber">Cargo Movement</span>
          </>
        }
        description="Victory Clearing Agency supports businesses and individuals with customs clearance, freight forwarding and cargo transportation — from the port of loading to the final destination."
        image="terminal-night"
        imageAlt="A container terminal at blue hour with gantry cranes working a docked container ship, illuminated by warm lights."
        crumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/contact" className="btn btn-primary btn-lg">
            Talk to Our Team
            <span className="btn-arrow">
              <Icon name="arrowUpRight" className="btn-arrow-up h-[18px] w-[18px]" strokeWidth={2} />
            </span>
          </Link>
          <Link to="/services" className="btn btn-glass btn-lg">
            Explore Services
            <span className="btn-arrow">
              <Icon name="arrowRight" className="h-[18px] w-[18px]" strokeWidth={2} />
            </span>
          </Link>
        </div>
      </PageHero>

      {/* Who we are */}
      <section className="relative overflow-hidden bg-white py-[clamp(5rem,8vw,8.5rem)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-16 h-[28rem] w-[28rem] rounded-full bg-ocean/[0.06] blur-[120px]"
        />
        <div className="shell relative grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal variant="mask" className="lg:col-span-6">
            <div className="relative mx-auto mb-12 max-w-[540px] lg:mx-0">
              <div className="aspect-[4/5] overflow-hidden rounded-[32px] border border-navy/5 shadow-[0_44px_96px_-44px_rgba(7,27,45,0.55)]">
                <Img
                  name="containers-aerial"
                  alt="Aerial view of a container terminal with neat stacks of shipping containers, gantry cranes and a docked vessel."
                  className="h-full w-full"
                  sizes="(min-width: 1024px) 44vw, 100vw"
                />
              </div>
              <div className="absolute -bottom-10 right-0 w-[54%] overflow-hidden rounded-[22px] border-[6px] border-white bg-white shadow-[0_32px_64px_-26px_rgba(7,27,45,0.5)] sm:-right-5 lg:-right-8">
                <div className="aspect-[4/3] overflow-hidden rounded-[16px]">
                  <Img
                    name="warehouse-interior"
                    alt="Interior of a busy logistics warehouse with palletised goods and a forklift."
                    className="h-full w-full"
                    sizes="(min-width: 1024px) 24vw, 50vw"
                  />
                </div>
              </div>
              <span
                aria-hidden="true"
                className="absolute -top-5 left-8 h-16 w-16 rounded-tl-[22px] border-l-2 border-t-2 border-amber/80"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Who We Are</Eyebrow>
              <h2 className="h-display mt-5 text-navy">
                A Logistics Partner <span className="text-ocean">Built Around Your Cargo</span>
              </h2>
            </Reveal>
            <Reveal delay={90}>
              <p className="body-lead mt-6 max-w-xl text-ink/80">
                Victory Clearing Agency is a customs clearance, freight forwarding and cargo transportation company
                serving customers in Rwanda. We operate from Kigali and maintain a presence at Rusumo Border.
              </p>
              <p className="mt-4 max-w-xl text-[15.5px] leading-[1.8] text-muted">
                Our role is to help coordinate the movement of your goods — from the port of loading, through clearance,
                and onward to the final destination. We work with importers and exporters, businesses bringing
                commercial goods into the country, freight and logistics customers, and individuals who need support
                with customs clearance.
              </p>
              <p className="mt-4 max-w-xl text-[15.5px] leading-[1.8] text-muted">
                Good logistics starts with clear communication. That means listening first, being open about what has
                been confirmed and what is still in progress, and staying reachable whenever you need us.
              </p>
            </Reveal>

            <Reveal variant="fade" delay={140}>
              <figure className="mt-8 border-l-2 border-amber pl-5">
                <blockquote className="font-display text-[17px] font-semibold leading-[1.6] tracking-[-0.015em] text-navy">
                  &ldquo;{SITE.slogan}&rdquo;
                </blockquote>
                <figcaption className="mt-2.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-muted">
                  Victory Clearing Agency
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={160}>
              <ul className="mt-8 flex flex-wrap gap-2">
                {AUDIENCE.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-navy/10 bg-pearl px-3.5 py-1.5 text-[12px] font-medium text-navy/75"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/services" className="btn btn-navy mt-8">
                Explore Our Services
                <span className="btn-arrow">
                  <Icon name="arrowRight" className="h-[17px] w-[17px]" strokeWidth={2} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What we do — editorial ledger of services */}
      <section className="relative overflow-hidden bg-pearl py-[clamp(5rem,8vw,8.5rem)]">
        <div
          aria-hidden="true"
          className="bg-blueprint-light pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(180deg,transparent_0%,black_20%,black_70%,transparent_100%)]"
        />
        <div className="shell relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <Reveal className="lg:col-span-7">
              <Eyebrow>What We Do</Eyebrow>
              <h2 className="h-display mt-5 max-w-[17ch] text-navy">
                Three Services. <span className="text-ocean">One Point of Contact.</span>
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-5 lg:pb-1" delay={110}>
              <p className="body-lead max-w-xl text-muted">
                From clearance documentation to the final road leg, we help coordinate the different pieces that keep
                your cargo moving.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 lg:mt-14">
            {SERVICES.map((service, index) => (
              <Reveal key={service.slug} delay={index * 90}>
                <Link
                  to={service.href}
                  className="group grid items-center gap-6 rounded-[28px] border border-navy/8 bg-white p-4 shadow-[0_20px_50px_-36px_rgba(7,27,45,0.4)] transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:border-ocean/30 hover:shadow-[0_32px_70px_-38px_rgba(7,27,45,0.45)] lg:grid-cols-12 lg:gap-8 lg:p-5"
                >
                  <div className="order-2 flex flex-col lg:order-1 lg:col-span-8 lg:px-4">
                    <div className="flex items-center gap-3.5">
                      <span className="font-display text-[12px] font-bold tracking-[0.2em] text-amber-deep">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true" className="h-px w-8 bg-amber/60" />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                        {service.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold tracking-[-0.03em] text-navy transition-colors duration-300 group-hover:text-ocean-deep">
                      {service.name}
                    </h3>
                    <p className="mt-2.5 max-w-2xl text-[14.5px] leading-[1.8] text-muted">{service.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold text-navy">
                      Explore this service
                      <Icon
                        name="arrowRight"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={2}
                      />
                    </span>
                  </div>
                  <div className="order-1 lg:order-2 lg:col-span-4">
                    <div className="aspect-[16/10] overflow-hidden rounded-[20px]">
                      <Img
                        name={service.image}
                        alt={service.imageAlt}
                        className="h-full w-full"
                        imgClassName="object-cover object-center transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                        sizes="(min-width: 1024px) 30vw, 100vw"
                      />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Where we are */}
      <section className="relative overflow-hidden bg-white py-[clamp(5rem,8vw,8.5rem)]">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal variant="mask" className="lg:col-span-6">
            <figure>
              <div className="aspect-[4/3] overflow-hidden rounded-[30px] border border-navy/5 shadow-[0_36px_80px_-40px_rgba(7,27,45,0.5)]">
                <Img
                  name="kigali-day"
                  alt="Aerial view of Kigali, Rwanda, showing green hills and the city's buildings under a bright sky."
                  className="h-full w-full"
                  sizes="(min-width: 1024px) 46vw, 100vw"
                />
              </div>
              <figcaption className="mt-3 flex items-start gap-2 text-[11.5px] leading-relaxed text-muted">
                <Icon name="pin" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-deep" />
                Kigali, Rwanda — city view (Pexels). This photograph does not depict a Victory-owned facility.
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Where We Are</Eyebrow>
              <h2 className="h-display mt-5 text-navy">
                Close to Where <span className="text-ocean">Your Cargo Moves</span>
              </h2>
              <p className="body-lead mt-6 max-w-xl text-muted">
                We keep a corporate and customer enquiry location in Kigali and a border-area presence at Rusumo
                Border — so you have a local point of contact for your questions.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4">
              {LOCATIONS.map((location, index) => (
                <Reveal key={location.id} variant="fade" delay={index * 90}>
                  <div className="rounded-[22px] border border-navy/8 bg-pearl p-5 sm:p-6">
                    <div className="flex items-start gap-3.5">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] border border-amber/30 bg-amber/[0.08] text-amber">
                        <Icon name="pin" className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-[1.05rem] font-bold tracking-[-0.015em] text-navy">
                          {location.name}
                        </h3>
                        <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ocean-deep">
                          {location.role}
                        </p>
                        <p className="mt-2.5 text-[13.5px] leading-[1.75] text-muted">{location.description}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Link to="/contact#locations" className="btn btn-navy mt-8">
              See Our Locations
              <span className="btn-arrow">
                <Icon name="arrowRight" className="h-[17px] w-[17px]" strokeWidth={2} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Work With Us"
        title={
          <>
            Let&rsquo;s Move Your <span className="text-amber">Cargo Together.</span>
          </>
        }
        text="Tell us what you need to clear, forward or transport. Our team will discuss the right support with you."
        image="cranes-dusk"
        imageAlt="Container cranes and a cargo ship illuminated at dusk."
        primary={{ label: "Request a Quote", to: "/contact#quote" }}
        secondary={{
          label: "WhatsApp Our Team",
          href: whatsappUrl("Hello Victory Clearing Agency, I would like to talk about working with you."),
        }}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Our Process                                                        */
/* ------------------------------------------------------------------ */

const PROCESS_CHECKLIST = [
  "The service you need",
  "What the goods are",
  "Quantity and weight or volume, if known",
  "Origin and destination",
  "The timeline you have in mind",
  "Any documents you already hold",
];

const PROCESS_PROMISES = [
  "The service and scope confirmed with you before work begins.",
  "Clear communication about what has been confirmed and what is still in progress.",
  "No delivery timelines promised until they have been agreed with you.",
];

export function ProcessPage() {
  useSeo({
    title: PAGE_META.process.title,
    description: PAGE_META.process.description,
    path: "/process",
    image: "/images/roads-trucks-1600.webp",
    jsonLd: breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Our Process", path: "/process" },
    ]),
  });

  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title={
          <>
            From Enquiry to <span className="text-amber">Final Destination</span>
          </>
        }
        description="A clear, four-step way of working — from your first message to the agreed destination — with confirmation at each stage."
        image="roads-trucks"
        imageAlt="Heavy-duty trucks travelling along a highway through forested hills in warm evening light."
        crumbs={[{ label: "Home", to: "/" }, { label: "Our Process" }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/contact#quote" className="btn btn-primary btn-lg">
            Request a Quote
            <span className="btn-arrow">
              <Icon name="arrowUpRight" className="btn-arrow-up h-[18px] w-[18px]" strokeWidth={2} />
            </span>
          </Link>
          <Link to="/contact" className="btn btn-glass btn-lg">
            Talk to Our Team
            <span className="btn-arrow">
              <Icon name="arrowRight" className="h-[18px] w-[18px]" strokeWidth={2} />
            </span>
          </Link>
        </div>
      </PageHero>

      {/* Detailed vertical timeline */}
      <section className="relative overflow-hidden bg-white py-[clamp(5rem,8vw,8.5rem)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-10 h-[26rem] w-[26rem] rounded-full bg-ocean/[0.06] blur-[120px]"
        />
        <div className="shell relative grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <Eyebrow>How We Work</Eyebrow>
                <h2 className="h-display mt-5 max-w-[15ch] text-navy">
                  A Clear Path from First Message to <span className="text-ocean">Handover</span>
                </h2>
                <p className="body-lead mt-6 max-w-lg text-muted">
                  Every shipment is different, but our way of working stays the same: we listen, we review, we
                  coordinate, and we keep you informed. The scope is always confirmed with you before work begins.
                </p>
              </Reveal>

              <Reveal variant="fade" delay={120} className="mt-8">
                <div className="glass-light rounded-[24px] p-6">
                  <p className="font-display text-[15px] font-bold tracking-[-0.015em] text-navy">
                    What you can expect from us
                  </p>
                  <ul className="mt-4 grid gap-3.5">
                    {PROCESS_PROMISES.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[13.5px] leading-[1.7] text-ink/80">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-amber/35 bg-amber/[0.1] text-amber-deep">
                          <Icon name="check" className="h-3 w-3" strokeWidth={2.4} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute bottom-8 left-6 top-8 w-px bg-navy/10"
              />
              <ol className="relative grid gap-5">
                {PROCESS_STEPS.map((step, index) => (
                  <li key={step.number} className="relative pl-20 sm:pl-24">
                    <div className="absolute left-0 top-5 z-10 grid h-12 w-12 place-items-center rounded-full border border-navy/10 bg-white text-ocean shadow-[0_14px_28px_-16px_rgba(7,27,45,0.55)]">
                      <Icon name={step.icon} className="h-[19px] w-[19px]" />
                      <span
                        aria-hidden="true"
                        className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-amber px-1 font-display text-[9px] font-bold text-navy"
                      >
                        {index + 1}
                      </span>
                    </div>

                    <Reveal delay={index * 90}>
                      <article className="glass-light relative overflow-hidden rounded-[26px] p-6 sm:p-8">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-5 top-3 font-display text-[4.5rem] font-extrabold leading-none tracking-[-0.04em] text-navy/[0.055]"
                        >
                          {step.number}
                        </span>
                        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-deep">
                          Step {step.number}
                        </p>
                        <h3 className="relative mt-3 max-w-[18ch] font-display text-[clamp(1.3rem,2vw,1.6rem)] font-bold leading-tight tracking-[-0.025em] text-navy">
                          {step.title}
                        </h3>
                        <p className="relative mt-3 max-w-xl text-[14.5px] leading-[1.8] text-muted">{step.text}</p>
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* What helps us help you */}
      <section className="relative overflow-hidden bg-pearl py-[clamp(4.5rem,7vw,7rem)]">
        <div
          aria-hidden="true"
          className="bg-blueprint-light pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(180deg,transparent_0%,black_25%,transparent_100%)]"
        />
        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Before You Write</Eyebrow>
              <h2 className="h-display mt-5 text-navy">
                The Details That <span className="text-ocean">Help Us Help You</span>
              </h2>
              <p className="body-lead mt-6 max-w-lg text-muted">
                You do not need every answer to get started. Share what you know about your cargo and your timeline,
                and we will guide you from there.
              </p>
            </Reveal>
            <Reveal variant="fade" delay={100}>
              <Link to="/contact#quote" className="btn btn-primary mt-8">
                Prepare a Quote Request
                <span className="btn-arrow">
                  <Icon name="arrowUpRight" className="btn-arrow-up h-[17px] w-[17px]" strokeWidth={2} />
                </span>
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal variant="fade" delay={120}>
              <div className="glass-light rounded-[28px] p-6 sm:p-8">
                <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {PROCESS_CHECKLIST.map((item, index) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 border-b border-navy/8 pb-4 text-[14px] leading-[1.6] text-navy/80"
                    >
                      <span className="font-display text-[11px] font-bold tracking-[0.16em] text-amber-deep">
                        0{index + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[12.5px] leading-relaxed text-muted">
                  If you already hold documents such as an invoice, packing list or transport document, let us know. We
                  will tell you what else may be required for your consignment.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Ready When You Are"
        title={
          <>
            Ready for <span className="text-amber">Step One?</span>
          </>
        }
        text="Tell us about your cargo and logistics requirements. Our team will contact you to discuss the next steps."
        image="service-transport"
        imageAlt="A heavy-duty truck hauling a blue shipping container along a highway through green hills at sunset."
        primary={{ label: "Request a Quote", to: "/contact#quote" }}
        secondary={{ label: "WhatsApp Our Team", href: whatsappUrl(DEFAULT_WHATSAPP_MESSAGE) }}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Contact / Request a Quote                                          */
/* ------------------------------------------------------------------ */

type Channel = { icon: IconKey; label: string; value: string; href: string; external?: boolean };

const CHANNELS: Channel[] = [
  {
    icon: "phone",
    label: "Call us",
    value: SITE.phoneDisplay,
    href: SITE.phoneHref,
  },
  {
    icon: "chat",
    label: "WhatsApp",
    value: SITE.whatsappDisplay,
    href: whatsappUrl(DEFAULT_WHATSAPP_MESSAGE),
    external: true,
  },
  {
    icon: "mail",
    label: "Email",
    value: SITE.email,
    href: SITE.emailHref,
  },
];

export function ContactPage() {
  useSeo({
    title: PAGE_META.contact.title,
    description: PAGE_META.contact.description,
    path: "/contact",
    image: "/images/kigali-dusk-1600.webp",
    jsonLd: [
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact — Victory Clearing Agency",
        url: `${SITE.url}/contact`,
        description: PAGE_META.contact.description,
      },
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let&rsquo;s Talk About <span className="text-amber">Your Cargo.</span>
          </>
        }
        description="Call, WhatsApp or email our team, or send us details of your shipment below. We are available 24 hours a day, Monday to Sunday."
        image="kigali-dusk"
        imageAlt="Aerial view of Kigali, Rwanda at dusk, with illuminated roads winding between green hills and the city's skyline."
        imagePosition="object-center"
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      />

      <section
        id="contact"
        className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#f8fafc_0%,#f1f6fa_100%)] py-[clamp(4.5rem,7vw,7.5rem)]"
      >
        <div
          aria-hidden="true"
          className="bg-blueprint-light pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(180deg,transparent_0%,black_18%,black_72%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-24 h-[26rem] w-[26rem] rounded-full bg-ocean/[0.08] blur-[110px]"
        />

        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct contact */}
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Get in Touch</Eyebrow>
              <h2 className="h-display mt-5 text-navy">
                Reach Us Directly, <span className="text-ocean">Any Time.</span>
              </h2>
              <p className="body-lead mt-6 max-w-lg text-muted">
                Call or message our team in Kigali, write to us by email, or use the quote form. We are available 24
                hours a day, Monday to Sunday.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-3">
              {CHANNELS.map((channel, index) => (
                <Reveal key={channel.label} variant="fade" delay={index * 80}>
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 rounded-[22px] border border-navy/8 bg-white p-4 shadow-[0_20px_50px_-36px_rgba(7,27,45,0.4)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-0.5 hover:border-ocean/30 hover:shadow-[0_26px_60px_-38px_rgba(7,27,45,0.45)] sm:p-5"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] border border-amber/30 bg-amber/[0.08] text-amber transition-colors duration-300 group-hover:bg-amber group-hover:text-navy">
                      <Icon name={channel.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                        {channel.label}
                      </span>
                      <span className="mt-1 block break-all font-display text-[15.5px] font-bold tracking-[-0.01em] text-navy">
                        {channel.value}
                      </span>
                    </span>
                    <span className="ml-auto shrink-0 text-navy/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-amber-deep">
                      <Icon name="arrowUpRight" className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </a>
                </Reveal>
              ))}

              <Reveal variant="fade" delay={240}>
                <div className="flex items-center gap-4 rounded-[22px] border border-navy/8 bg-white p-4 sm:p-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] border border-navy/10 bg-pearl text-ocean">
                    <Icon name="clock" className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                      Availability
                    </span>
                    <span className="mt-1 block font-display text-[15.5px] font-bold tracking-[-0.01em] text-navy">
                      24 hours a day, Monday to Sunday
                    </span>
                  </span>
                </div>
              </Reveal>
            </div>

            <Reveal variant="fade" delay={200}>
              <div className="mt-8 rounded-[24px] border border-navy/8 bg-white/70 p-5 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Our locations</p>
                <ul className="mt-4 grid gap-4">
                  {LOCATIONS.map((location) => (
                    <li key={location.id} className="flex items-start gap-3">
                      <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-amber-deep" />
                      <span className="min-w-0">
                        <span className="block font-display text-[13.5px] font-bold text-navy">{location.name}</span>
                        <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted">{location.role}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact#locations"
                  className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-navy transition-colors duration-300 hover:text-ocean-deep"
                >
                  View Kigali &amp; Rusumo Border on our map
                  <Icon name="arrowRight" className="h-4 w-4" strokeWidth={2} />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Quote form */}
          <div className="lg:col-span-7">
            <Reveal variant="fade" delay={100}>
              <div
                id="quote"
                className="scroll-mt-28 rounded-[30px] border border-white/80 bg-white/[0.86] p-5 shadow-[0_36px_90px_-40px_rgba(7,27,45,0.45)] backdrop-blur-xl sm:p-8"
              >
                <div className="flex flex-col gap-3 border-b border-navy/10 pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-deep">Quote request</p>
                    <h2 className="mt-2 font-display text-[clamp(1.5rem,2.6vw,1.95rem)] font-bold tracking-[-0.025em] text-navy">
                      Tell us about your cargo
                    </h2>
                  </div>
                  <p className="flex items-center gap-2 text-[12px] font-medium text-muted">
                    <Icon name="clock" className="h-4 w-4 shrink-0 text-amber-deep" />
                    Available 24/7 · Monday to Sunday
                  </p>
                </div>
                <div className="mt-6">
                  <QuoteForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <LocationsSection />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 404                                                                */
/* ------------------------------------------------------------------ */

export function NotFoundPage() {
  useSeo({
    title: "Page not found",
    description:
      "The page you are looking for could not be found. Explore Victory Clearing Agency's customs clearance, freight forwarding and cargo transportation services in Rwanda.",
    path: "/404",
    noindex: true,
  });

  return (
    <section className="relative isolate flex min-h-[82svh] items-center overflow-hidden bg-navy-deep py-32 text-white">
      <div
        aria-hidden="true"
        className="bg-blueprint pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(80%_80%_at_50%_50%,black_0%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[34rem] w-[34rem] rounded-full bg-ocean/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-amber/[0.12] blur-[130px]"
      />

      <div className="shell relative">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-0 select-none font-display text-[clamp(8rem,24vw,20rem)] font-extrabold leading-none tracking-[-0.06em] text-white/[0.045] lg:-top-24"
        >
          404
        </p>
        <div className="relative max-w-2xl">
          <Eyebrow tone="onDark">Page Not Found</Eyebrow>
          <h1 className="h-display mt-5 text-white">
            This Route Is <span className="text-amber">Off the Map.</span>
          </h1>
          <p className="body-lead mt-6 max-w-xl text-white/70">
            The page you are looking for could not be found. Let&rsquo;s get you back to solid ground — explore our
            logistics services or talk to our team about your cargo.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className="btn btn-primary btn-lg">
              Back to Home
              <span className="btn-arrow">
                <Icon name="arrowRight" className="h-[18px] w-[18px]" strokeWidth={2} />
              </span>
            </Link>
            <Link to="/contact" className="btn btn-glass btn-lg">
              Contact Our Team
              <span className="btn-arrow">
                <Icon name="arrowUpRight" className="btn-arrow-up h-[18px] w-[18px]" strokeWidth={2} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
