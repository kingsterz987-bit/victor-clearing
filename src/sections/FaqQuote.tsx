import { useId, useState } from "react";
import { Link } from "@/lib/router";
import { DEFAULT_WHATSAPP_MESSAGE, FAQS, SITE, whatsappUrl } from "@/data/site";
import { Icon, Img, Reveal } from "@/components/primitives";
import { QuoteForm } from "@/components/QuoteForm";
import { Eyebrow } from "@/components/ui";
import { cn } from "@/utils/cn";

/** Section 09 — accessible accordion FAQ. */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  return (
    <section id="faq" className="relative scroll-mt-24 overflow-hidden bg-white py-[clamp(5rem,8vw,8.5rem)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-8 h-[26rem] w-[26rem] rounded-full bg-ocean/[0.06] blur-[120px]"
      />

      <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Eyebrow>FAQs</Eyebrow>
              <h2 className="h-display mt-5 text-navy">
                Frequently Asked <span className="text-ocean">Questions</span>
              </h2>
              <p className="mt-5 max-w-md text-[15.5px] leading-[1.8] text-muted">
                Clear answers to the questions we hear most often about customs clearance, cargo transportation and
                working with Victory Clearing Agency.
              </p>
            </Reveal>

            <Reveal variant="fade" delay={120} className="mt-8">
              <div className="glass-light rounded-[24px] p-5 sm:p-6">
                <p className="font-display text-[15px] font-bold tracking-[-0.015em] text-navy">Still have a question?</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                  Our team is available 24 hours a day, Monday to Sunday.
                </p>
                <div className="mt-4 grid gap-2.5">
                  <a
                    href={SITE.phoneHref}
                    className="group inline-flex items-center gap-3 text-[13.5px] font-semibold text-navy transition-colors duration-300 hover:text-ocean-deep"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] border border-amber/30 bg-amber/[0.08] text-amber transition-colors duration-300 group-hover:bg-amber group-hover:text-navy">
                      <Icon name="phone" className="h-4 w-4" />
                    </span>
                    {SITE.phoneDisplay}
                  </a>
                  <a
                    href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 text-[13.5px] font-semibold text-navy transition-colors duration-300 hover:text-ocean-deep"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] border border-amber/30 bg-amber/[0.08] text-amber transition-colors duration-300 group-hover:bg-amber group-hover:text-navy">
                      <Icon name="chat" className="h-4 w-4" />
                    </span>
                    WhatsApp our team
                  </a>
                  <a
                    href={SITE.emailHref}
                    className="group inline-flex items-start gap-3 break-all text-[13.5px] font-semibold text-navy transition-colors duration-300 hover:text-ocean-deep"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] border border-amber/30 bg-amber/[0.08] text-amber transition-colors duration-300 group-hover:bg-amber group-hover:text-navy">
                      <Icon name="mail" className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 break-all leading-snug">{SITE.email}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="grid gap-3 sm:gap-3.5">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const buttonId = `${uid}-q-${index}`;
              const panelId = `${uid}-a-${index}`;
              return (
                <Reveal key={faq.question} delay={index * 60} variant="fade">
                  <div
                    className={cn(
                      "overflow-hidden rounded-[22px] border transition-[background-color,border-color,box-shadow] duration-500",
                      isOpen
                        ? "border-amber/45 bg-white shadow-[0_24px_56px_-32px_rgba(7,27,45,0.35)]"
                        : "border-navy/8 bg-pearl/70 hover:border-navy/20 hover:bg-white",
                    )}
                  >
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
                      >
                        <span className="font-display text-[16px] font-bold leading-snug tracking-[-0.013em] text-navy sm:text-[17.5px]">
                          {faq.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300",
                            isOpen
                              ? "border-amber bg-amber text-navy"
                              : "border-navy/15 bg-white text-navy",
                          )}
                        >
                          <Icon name={isOpen ? "minus" : "plus"} className="h-4 w-4" strokeWidth={2.3} />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-6 text-[14.5px] leading-[1.85] text-muted sm:px-7 sm:pb-7 sm:pr-14">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal variant="fade" delay={120} className="mt-6">
            <p className="text-[12.5px] leading-relaxed text-muted">
              Need something specific clarified?{" "}
              <Link
                to="/contact"
                className="font-semibold text-navy underline decoration-amber decoration-2 underline-offset-4 transition-colors hover:text-ocean-deep"
              >
                Contact our team
              </Link>{" "}
              and we will be glad to help.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Section 10 — cinematic quote request with the glass quotation form. */
export function QuoteSection({ id = "quote" }: { id?: string }) {
  return (
    <section
      id={id}
      className="relative isolate scroll-mt-24 overflow-hidden bg-navy-deep py-[clamp(5rem,8vw,8.5rem)] text-white"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Img
          name="road-horizon"
          alt=""
          className="absolute inset-0 h-full w-full"
          imgClassName="object-cover object-[center_58%]"
          sizes="100vw"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,18,31,0.97)_0%,rgba(5,22,38,0.93)_32%,rgba(6,24,40,0.8)_62%,rgba(6,24,40,0.72)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,18,31,0.88)_0%,rgba(4,18,31,0.3)_24%,rgba(4,18,31,0.36)_70%,rgba(4,18,31,0.95)_100%)]"
      />
      <div
        aria-hidden="true"
        className="bg-blueprint absolute inset-0 -z-10 opacity-30 [mask-image:linear-gradient(180deg,black_0%,transparent_60%)]"
      />

      <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Copy + direct contact */}
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow tone="onDark">Request a Quote</Eyebrow>
            <h2 className="h-display mt-5 max-w-[13ch] text-white">
              Ready to Move <span className="text-amber">Your Cargo?</span>
            </h2>
            <p className="body-lead mt-6 max-w-lg text-white/72">
              Tell us about your shipment and logistics requirements. Our team will contact you to discuss the next
              steps.
            </p>
          </Reveal>

          <Reveal variant="fade" delay={120}>
            <ul className="mt-8 grid gap-3.5 text-[14px]">
              <li>
                <a
                  href={SITE.phoneHref}
                  className="group inline-flex items-center gap-3 text-white/80 transition-colors duration-300 hover:text-amber"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] border border-white/12 bg-white/[0.06] text-amber transition-colors duration-300 group-hover:bg-amber group-hover:text-navy">
                    <Icon name="phone" className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Call us</span>
                    <span className="mt-0.5 block font-semibold">{SITE.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-white/80 transition-colors duration-300 hover:text-amber"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] border border-white/12 bg-white/[0.06] text-amber transition-colors duration-300 group-hover:bg-amber group-hover:text-navy">
                    <Icon name="chat" className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                      WhatsApp
                    </span>
                    <span className="mt-0.5 block font-semibold">{SITE.whatsappDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.emailHref}
                  className="group inline-flex items-start gap-3 break-all text-white/80 transition-colors duration-300 hover:text-amber"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] border border-white/12 bg-white/[0.06] text-amber transition-colors duration-300 group-hover:bg-amber group-hover:text-navy">
                    <Icon name="mail" className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 break-all">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Email</span>
                    <span className="mt-0.5 block font-semibold">{SITE.email}</span>
                  </span>
                </a>
              </li>
              <li className="inline-flex items-center gap-3 text-white/70">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] border border-white/12 bg-white/[0.06] text-amber">
                  <Icon name="clock" className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                    Availability
                  </span>
                  <span className="mt-0.5 block font-semibold">24 hours a day, Monday to Sunday</span>
                </span>
              </li>
            </ul>

            <figure className="glass-dark mt-8 hidden rounded-[22px] p-5 lg:block">
              <Icon name="quote" className="h-5 w-5 text-amber" />
              <blockquote className="mt-2.5 font-display text-[14.5px] font-medium leading-[1.65] text-white/85">
                &ldquo;{SITE.slogan}&rdquo;
              </blockquote>
            </figure>
          </Reveal>
        </div>

        {/* Glass form panel */}
        <div className="lg:col-span-7">
          <Reveal variant="fade" delay={100}>
            <div className="relative rounded-[30px] border border-white/45 bg-white/[0.93] p-5 shadow-[0_44px_110px_-36px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:p-8">
              <div className="flex flex-col gap-3 border-b border-navy/10 pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-deep">Quote request</p>
                  <h3 className="mt-2 font-display text-[clamp(1.35rem,2.4vw,1.8rem)] font-bold tracking-[-0.025em] text-navy">
                    Tell us about your cargo
                  </h3>
                </div>
                <p className="flex items-center gap-2 text-[12px] font-medium text-muted">
                  <Icon name="clock" className="h-4 w-4 shrink-0 text-amber-deep" />
                  Available 24/7 · Monday to Sunday
                </p>
              </div>
              <p className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber/35 bg-amber/[0.07] px-4 py-3 text-[12.5px] leading-relaxed text-navy/80 sm:hidden">
                <Icon name="chat" className="mt-0.5 h-4 w-4 shrink-0 text-amber-deep" />
                <span>
                  Prefer to chat first?{" "}
                  <a
                    href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-navy underline decoration-amber decoration-2 underline-offset-4"
                  >
                    Message us on WhatsApp
                  </a>{" "}
                  — available 24/7.
                </span>
              </p>
              <div className="mt-6">
                <QuoteForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
