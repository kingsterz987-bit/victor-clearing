import type { ReactNode } from "react";
import { Link } from "@/lib/router";
import { Img, Icon } from "./primitives";
import { Eyebrow } from "./ui";
import { cn } from "@/utils/cn";

export type Crumb = { label: string; to?: string };

/** Cinematic page header used by every inner page. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  crumbs,
  imagePosition = "object-center",
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  image: string;
  imageAlt: string;
  crumbs: Crumb[];
  imagePosition?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[clamp(28rem,58vh,38rem)] flex-col justify-end overflow-hidden bg-navy-deep text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Img
          name={image}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full"
          imgClassName={cn("object-cover", imagePosition)}
          sizes="100vw"
          priority
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,18,31,0.95)_0%,rgba(5,22,38,0.86)_34%,rgba(7,27,45,0.5)_66%,rgba(7,27,45,0.38)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,18,31,0.82)_0%,rgba(4,18,31,0.24)_32%,rgba(4,18,31,0.22)_58%,rgba(4,18,31,0.93)_100%)]"
      />
      <div
        aria-hidden="true"
        className="bg-blueprint absolute inset-0 -z-10 opacity-35 [mask-image:linear-gradient(180deg,transparent_0%,black_40%,transparent_100%)]"
      />

      <div className="shell relative pb-12 pt-[clamp(8.5rem,17vh,11rem)] sm:pb-16 lg:pb-20">
        <nav aria-label="Breadcrumb" className="mb-7">
          <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-medium text-white/55">
            {crumbs.map((crumb, index) => (
              <li key={crumb.label} className="inline-flex items-center gap-2.5">
                {index > 0 && (
                  <span aria-hidden="true" className="text-white/25">
                    /
                  </span>
                )}
                {crumb.to ? (
                  <Link to={crumb.to} className="transition-colors duration-200 hover:text-amber">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white/85">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <Eyebrow tone="onDark">{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-5xl font-display text-[clamp(2.3rem,5vw,4.35rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl font-hero-body text-[15.5px] leading-[1.8] text-white/72 sm:text-[17px]">
          {description}
        </p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}

type BandAction = { label: string; to?: string; href?: string };

/** Full-width photographic call-to-action band used at the foot of inner pages. */
export function CtaBand({
  eyebrow = "Start a conversation",
  title,
  text,
  image = "cranes-dusk",
  imageAlt = "Container cranes and a cargo ship illuminated at dusk.",
  primary = { label: "Request a Quote", to: "/contact#quote" },
  secondary,
}: {
  eyebrow?: string;
  title?: ReactNode;
  text?: string;
  image?: string;
  imageAlt?: string;
  primary?: BandAction;
  secondary?: BandAction;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Img
          name={image}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full"
          imgClassName="object-cover object-center"
          sizes="100vw"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,18,31,0.97)_0%,rgba(5,22,38,0.92)_38%,rgba(7,27,45,0.66)_70%,rgba(7,27,45,0.5)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,18,31,0.55)_0%,rgba(4,18,31,0.2)_45%,rgba(4,18,31,0.7)_100%)]"
      />

      <div className="shell relative flex flex-col gap-9 py-[clamp(3.75rem,6.5vw,6.25rem)] lg:flex-row lg:items-end lg:justify-between lg:gap-14">
        <div className="max-w-2xl">
          <Eyebrow tone="onDark">{eyebrow}</Eyebrow>
          <h2 className="h-display mt-5 text-white">
            {title ?? (
              <>
                Let&rsquo;s Keep Your <span className="text-amber">Cargo Moving.</span>
              </>
            )}
          </h2>
          <p className="body-lead mt-5 max-w-xl text-white/68">
            {text ??
              "Tell us what you need to move and where it needs to go. Our team is ready to discuss the right support for your shipment."}
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col xl:flex-row">
          {primary.to ? (
            <Link to={primary.to} className="btn btn-primary btn-lg">
              {primary.label}
              <span className="btn-arrow">
                <Icon name="arrowUpRight" className="btn-arrow-up h-[18px] w-[18px]" strokeWidth={2} />
              </span>
            </Link>
          ) : (
            <a href={primary.href} className="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
              {primary.label}
              <span className="btn-arrow">
                <Icon name="arrowUpRight" className="btn-arrow-up h-[18px] w-[18px]" strokeWidth={2} />
              </span>
            </a>
          )}
          {secondary &&
            (secondary.to ? (
              <Link to={secondary.to} className="btn btn-glass btn-lg">
                {secondary.label}
                <span className="btn-arrow">
                  <Icon name="arrowRight" className="h-[18px] w-[18px]" strokeWidth={2} />
                </span>
              </Link>
            ) : (
              <a href={secondary.href} className="btn btn-glass btn-lg" target="_blank" rel="noopener noreferrer">
                <Icon name="chat" className="h-[18px] w-[18px]" />
                {secondary.label}
              </a>
            ))}
        </div>
      </div>
    </section>
  );
}
