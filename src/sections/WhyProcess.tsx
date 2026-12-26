import { Link } from "@/lib/router";
import { PROCESS_STEPS, SITE, WHY_FEATURES } from "@/data/site";
import { Icon, Img, Parallax, Reveal, useInView } from "@/components/primitives";
import { Eyebrow } from "@/components/ui";
import { cn } from "@/utils/cn";

/** Section 05 — dark, layered "Why Choose Victory" with a 2×2 glass feature grid. */
export function WhySection() {
  return (
    <section
      id="why-victory"
      className="relative scroll-mt-24 overflow-hidden bg-navy py-[clamp(5rem,8vw,8.5rem)] text-white"
    >
      <div
        aria-hidden="true"
        className="dark-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-ocean/25 blur-[130px]"
      />

      <div className="shell relative grid gap-14 lg:grid-cols-12 lg:gap-14">
        {/* Layered photography */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <Reveal variant="mask">
            <div className="image-zoom relative pb-20 sm:pr-14">
              <div className="relative h-[460px] overflow-hidden rounded-[30px] border border-white/10 sm:h-[600px]">
                <img
                  src="https://images.pexels.com/photos/33537946/pexels-photo-33537946.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1400"
                  alt="Stacked multicoloured shipping containers under a clear blue sky"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-0 right-0 hidden h-[220px] w-[55%] overflow-hidden rounded-[24px] border-[6px] border-navy shadow-2xl sm:block">
                <img
                  src="https://images.pexels.com/photos/36136848/pexels-photo-36136848.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"
                  alt="Freight trucks transporting goods along a coastal road"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="glass-dark float-soft absolute bottom-7 left-4 flex items-center gap-3 p-4 sm:left-7">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-amber/20 bg-amber/10 text-amber">
                  <Icon name="clock" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-bold text-white">Available 24/7</span>
                  <span className="mt-1 block text-[10px] text-white/60">Monday to Sunday</span>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140} className="mt-16">
            <figure className="glass-dark relative max-w-[520px] rounded-[24px] p-5 sm:p-6">
              <Icon name="quote" className="h-6 w-6 text-amber" />
              <blockquote className="mt-3 font-display text-[15px] font-medium leading-[1.65] tracking-[-0.005em] text-white/88">
                &ldquo;{SITE.slogan}&rdquo;
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-2.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-white/45">
                <span aria-hidden="true" className="h-px w-6 bg-amber" />
                Victory Clearing Agency
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Copy + features */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <Reveal>
            <Eyebrow tone="onDark">Why Choose Victory</Eyebrow>
            <h2 className="h-display mt-5 max-w-[14ch] text-white">
              Why Choose <span className="text-amber">Victory?</span>
            </h2>
            <p className="body-lead mt-6 max-w-2xl text-white/68">
              A logistics partner focused on clear communication, coordinated cargo movement and customer satisfaction.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 sm:gap-5">
            {WHY_FEATURES.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 90} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-[24px] border border-white/12 bg-white/[0.055] p-6 backdrop-blur-xl transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 hover:border-amber/40 hover:bg-white/[0.09] hover:shadow-[0_32px_64px_-32px_rgba(0,0,0,0.7)] sm:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute right-5 top-5 font-display text-[11px] font-bold tracking-[0.2em] text-white/25"
                  >
                    0{index + 1}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-[14px] border border-amber/30 bg-amber/10 text-amber transition-all duration-500 group-hover:bg-amber group-hover:text-navy">
                    <Icon name={feature.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 pr-8 font-display text-[19px] font-bold leading-snug tracking-[-0.018em] text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.78] text-white/65">{feature.text}</p>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-amber to-transparent transition-transform duration-500 group-hover:scale-x-100"
                  />
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140} className="mt-8">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 text-[13.5px] font-semibold text-white/85 transition-colors duration-300 hover:text-amber"
            >
              Talk to our team about your cargo
              <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-white/[0.06] transition-all duration-300 group-hover:border-amber group-hover:bg-amber group-hover:text-navy">
                <Icon name="arrowRight" className="h-4 w-4" strokeWidth={2} />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Section 06 — four-step timeline: horizontal on desktop, vertical on mobile. */
export function ProcessSection() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15, "0px 0px -10% 0px");

  return (
    <section
      id="process"
      className="relative scroll-mt-24 overflow-hidden bg-pearl py-[clamp(5rem,8vw,8.5rem)]"
    >
      <div
        aria-hidden="true"
        className="bg-blueprint-light pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(180deg,transparent_0%,black_20%,black_70%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 h-[26rem] w-[26rem] rounded-full bg-ocean/[0.08] blur-[120px]"
      />

      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Our Process</Eyebrow>
            <h2 className="h-display mt-5 max-w-[15ch] text-navy">
              From Enquiry to <span className="text-ocean">Final Destination</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pb-1" delay={110}>
            <p className="body-lead max-w-xl text-muted">
              Four clear steps keep your shipment moving: we confirm the service and the arrangements with you before
              any work begins, and we do not promise timelines that have not been agreed.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-12 lg:mt-16">
          {/* Vertical rail (mobile / tablet) */}
          <div aria-hidden="true" className="absolute bottom-4 left-6 top-4 w-px bg-navy/10 lg:hidden" />

          <ol className="grid gap-8 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <li key={step.number} className="relative pl-16 lg:pl-0">
                {/* Desktop connector from this node to the next */}
                {index < PROCESS_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-12 right-[-1.5rem] top-[23px] hidden h-[2px] overflow-hidden rounded-full bg-navy/8 lg:block"
                  >
                    <span
                      className={cn(
                        "block h-full w-full origin-left rounded-full bg-[linear-gradient(90deg,#0E426B_0%,#1463A5_55%,#F5A33B_100%)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]",
                        inView ? "scale-x-100" : "scale-x-0",
                      )}
                      style={{ transitionDelay: `${index * 180 + 180}ms` }}
                    />
                  </span>
                )}

                <div className="absolute left-0 top-0 z-10 grid h-12 w-12 place-items-center rounded-full border border-navy/10 bg-white text-ocean shadow-[0_14px_28px_-16px_rgba(7,27,45,0.55)] lg:relative lg:mb-6">
                  <Icon name={step.icon} className="h-[19px] w-[19px]" />
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-amber px-1 font-display text-[9px] font-bold text-navy"
                  >
                    {index + 1}
                  </span>
                </div>

                <Reveal delay={index * 110} className="h-full">
                  <article className="glass-light relative h-full overflow-hidden rounded-[24px] p-6 pt-7 sm:p-7">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-5 top-3.5 font-display text-[3.6rem] font-extrabold leading-none tracking-[-0.04em] text-navy/[0.06]"
                    >
                      {step.number}
                    </span>
                    <p className="relative text-[10px] font-bold uppercase tracking-[0.22em] text-amber-deep">
                      Step {step.number}
                    </p>
                    <h3 className="relative mt-3 max-w-[15ch] font-display text-[1.2rem] font-bold leading-[1.25] tracking-[-0.02em] text-navy">
                      {step.title}
                    </h3>
                    <p className="relative mt-3 text-[14px] leading-[1.78] text-muted">{step.text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={120} className="mt-12 lg:mt-14">
          <div className="glass-light flex flex-col gap-5 rounded-[26px] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <p className="font-display text-[1.15rem] font-bold tracking-[-0.02em] text-navy">
                Have a shipment in mind?
              </p>
              <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-muted">
                Start with step one — share your cargo details and our team will discuss the next steps with you.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <Link to="/contact#quote" className="btn btn-primary btn-sm">
                Request a Quote
                <span className="btn-arrow">
                  <Icon name="arrowUpRight" className="btn-arrow-up h-4 w-4" strokeWidth={2} />
                </span>
              </Link>
              <Link to="/process" className="btn btn-outline btn-sm">
                View Our Process
                <span className="btn-arrow">
                  <Icon name="arrowRight" className="h-4 w-4" strokeWidth={2} />
                </span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
