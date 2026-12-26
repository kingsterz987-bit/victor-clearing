import { DEFAULT_WHATSAPP_MESSAGE, LOCATIONS, NAV_LINKS, SERVICES, SITE, whatsappUrl } from "@/data/site";
import { Link } from "@/lib/router";
import { Icon, Logo } from "./primitives";

const footerLinkClass = "inline-flex items-center gap-2 text-[14px] text-white/68 transition-colors duration-200 hover:text-amber";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white/70">
      <div aria-hidden="true" className="bg-blueprint pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-24 h-[30rem] w-[30rem] rounded-full bg-ocean/20 blur-[120px]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber/55 to-transparent" />

      <div className="shell relative pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4 lg:pr-8">
            <Link to="/" aria-label="Victory Clearing Agency — home" className="inline-block">
              <Logo />
            </Link>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-white/62">
              Customs clearance, freight forwarding and cargo transportation from the port of loading to your final
              destination — operating in Kigali and at Rusumo Border, Rwanda.
            </p>
            <blockquote className="mt-7 border-l-2 border-amber/70 pl-4">
              <p className="font-display text-[14.5px] font-medium leading-relaxed text-white/80">
                &ldquo;{SITE.slogan}&rdquo;
              </p>
            </blockquote>
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-[12px] font-medium text-white/75">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-amber opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
              </span>
              Open 24 hours · Monday to Sunday
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer — explore" className="lg:col-span-2">
            <h2 className="font-display text-[11.5px] font-bold uppercase tracking-[0.22em] text-white/40">Explore</h2>
            <ul className="mt-5 grid gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/contact#quote" className={footerLinkClass}>
                  Request a Quote
                </Link>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Footer — services" className="lg:col-span-2">
            <h2 className="font-display text-[11.5px] font-bold uppercase tracking-[0.22em] text-white/40">Services</h2>
            <ul className="mt-5 grid gap-3">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link to={service.href} className={footerLinkClass}>
                    {service.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className={footerLinkClass}>
                  All Services
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-[11.5px] font-bold uppercase tracking-[0.22em] text-white/40">Contact</h2>
            <ul className="mt-5 grid gap-3 text-[14px]">
              <li>
                <a href={SITE.phoneHref} className={footerLinkClass}>
                  <Icon name="phone" className="h-4 w-4 shrink-0 text-amber" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
                  <Icon name="chat" className="h-4 w-4 shrink-0 text-amber" />
                  WhatsApp {SITE.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={SITE.emailHref} className={`${footerLinkClass} break-all`}>
                  <Icon name="mail" className="h-4 w-4 shrink-0 text-amber" />
                  {SITE.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-2 text-white/62">
                <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                <span>Available 24 hours a day, Monday to Sunday</span>
              </li>
            </ul>

            <div className="mt-6 grid gap-4 border-t border-white/10 pt-5">
              {LOCATIONS.map((location) => (
                <div key={location.id} className="flex items-start gap-2.5">
                  <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                  <div>
                    <p className="font-display text-[13.5px] font-bold text-white">{location.name}</p>
                    <p className="mt-0.5 text-[12.5px] leading-relaxed text-white/52">{location.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 py-7 text-[12px] leading-relaxed text-white/42 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <p>© {year} Victory Clearing Agency. All rights reserved.</p>
          <p className="max-w-2xl sm:text-right">
            Imagery is illustrative of international freight and logistics operations and does not depict Victory-owned
            facilities. Kigali city photography via Pexels.
          </p>
        </div>
      </div>

      {/* Oversized, understated brand wordmark */}
      <div aria-hidden="true" className="pointer-events-none relative select-none overflow-hidden">
        <p className="translate-y-[16%] whitespace-nowrap text-center font-display text-[clamp(5rem,22vw,20rem)] font-extrabold leading-[0.8] tracking-[-0.055em] text-white/[0.05]">
          VICTORY
        </p>
      </div>
    </footer>
  );
}
