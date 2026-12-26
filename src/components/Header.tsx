import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { DEFAULT_WHATSAPP_MESSAGE, NAV_LINKS, SERVICES, SITE, whatsappUrl, type NavLink } from "@/data/site";
import { Link, useRouter } from "@/lib/router";
import { cn } from "@/utils/cn";
import { Icon } from "./primitives";

function isActive(pathname: string, link: NavLink) {
  if (link.exact) return pathname === link.match;
  return pathname === link.match || pathname.startsWith(`${link.match}/`);
}

const menuLinkClass =
  "flex items-center justify-between rounded-2xl px-4 py-4 font-display text-[1.35rem] font-semibold tracking-[-0.02em] transition-colors duration-300";

function HeaderLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" aria-label="Victory Clearing Agency home" className="group inline-flex items-center gap-3 rounded-md">
      <span className={cn("relative grid shrink-0 place-items-center overflow-hidden rounded-[13px] border border-white/25 bg-white/10 shadow-lg backdrop-blur-md", compact ? "h-10 w-10" : "h-11 w-11")}>
        <svg viewBox="0 0 44 44" className="h-full w-full" aria-hidden="true">
          <path d="M9 12.5 22 7l13 5.5v16L22 37 9 28.5z" fill="#0B3554" fillOpacity=".72" stroke="#FFFFFF" strokeOpacity=".48" />
          <path d="m14 15 8 14 8-14" fill="none" stroke="#F5A33B" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 32h20" stroke="#fff" strokeOpacity=".55" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </span>
      <span className="flex flex-col">
        <span className="font-display text-[15px] font-extrabold leading-none tracking-[-0.025em] text-white">VICTORY</span>
        <span className="mt-1.5 text-[8.5px] font-bold leading-none tracking-[0.2em] text-sky">CLEARING AGENCY</span>
      </span>
    </Link>
  );
}

export function Header() {
  const { pathname, search, hash } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    let previousScrolled = false;
    const updateScrollState = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const isScrolled = scrollY > 32;
      if (isScrolled !== previousScrolled) {
        previousScrolled = isScrolled;
        setScrolled(isScrolled);
      }
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${maxScroll > 0 ? scrollY / maxScroll : 0})`;
      }
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(updateScrollState);
    };
    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /* Close the mobile menu whenever the route changes. */
  useEffect(() => {
    setOpen(false);
  }, [pathname, search, hash]);

  /* Lock the page while the menu is open, support Escape and desktop resize. */
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled ? "py-2 md:py-3" : "py-3 md:py-5")}>
        <div className="shell">
          <div className={cn("relative flex items-center justify-between rounded-[20px] border transition-all duration-500", scrolled ? "border-white/15 bg-navy/90 px-3 py-2.5 shadow-[0_12px_45px_rgba(2,17,31,.22)] backdrop-blur-xl md:px-5" : "border-white/15 bg-navy/15 px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] backdrop-blur-md md:px-5")}>
            <HeaderLogo compact={scrolled} />
            <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    aria-current={active ? "page" : undefined}
                    className={cn("relative flex items-center gap-1 rounded-full px-4 py-3 text-[13px] font-semibold transition-colors duration-300", active ? "text-white" : "text-white/72 hover:text-white")}
                  >
                    {link.label}
                    <span className={cn("absolute inset-x-4 bottom-1 h-px origin-left bg-amber transition-transform duration-300", active ? "scale-x-100" : "scale-x-0 hover:scale-x-100")} />
                  </Link>
                );
              })}
            </nav>
            <Link to="/contact#quote" onClick={() => setOpen(false)} className="btn btn-primary btn-sm hidden lg:inline-flex !min-h-[44px] !px-5 !py-2.5 !text-[12px]">
              Request a Quote
              <span className="btn-arrow"><Icon name="arrowRight" className="h-4 w-4" strokeWidth={2} /></span>
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <Menu size={21} />
            </button>
            <div ref={progressRef} className="absolute inset-x-5 bottom-0 h-px origin-left bg-amber/80" />
          </div>
        </div>

        {open && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <button
              aria-label="Close navigation menu"
              className="mobile-menu-backdrop absolute inset-0 h-full w-full bg-navy/65 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              className="mobile-menu-panel absolute inset-y-0 right-0 flex w-[min(92vw,420px)] flex-col overflow-y-auto border-l border-white/15 bg-navy/95 p-6 shadow-2xl backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between">
                <HeaderLogo />
                <button ref={closeRef} type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white" aria-label="Close navigation menu">
                  <X size={20} />
                </button>
              </div>
              <div className="my-8 h-px bg-white/10" />
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {NAV_LINKS.map((link, index) => {
                  const active = isActive(pathname, link);
                  return (
                    <div key={link.to} className="mobile-menu-link" style={{ animationDelay: `${80 + index * 55}ms` }}>
                      <Link to={link.to} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={cn(menuLinkClass, "border-b border-white/10 rounded-none px-0 py-5 font-display text-xl", active ? "text-amber" : "text-white")}>
                        {link.label}<ArrowRight size={18} className="text-sky" />
                      </Link>
                    </div>
                  );
                })}
              </nav>
              <div className="mt-6 space-y-2">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slateblue">Service details</p>
                {SERVICES.map((service) => <Link key={service.slug} to={`/services/${service.slug}`} onClick={() => setOpen(false)} className="block rounded-xl bg-white/[0.045] px-4 py-3 text-sm text-white/75 transition-colors hover:bg-white/10 hover:text-white">{service.name}</Link>)}
              </div>

              <div className="mt-auto space-y-3 pt-8">
                <Link to="/contact#quote" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                  Request a Quote
                  <span className="btn-arrow"><Icon name="arrowRight" className="h-[18px] w-[18px]" strokeWidth={2} /></span>
                </Link>
                <a href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="btn btn-glass w-full">
                  <MessageCircle size={17} className="text-amber" />Chat on WhatsApp
                </a>
                <a href={SITE.phoneHref} className="flex items-center justify-center gap-2 py-2 text-xs text-white/60"><Phone size={13} />{SITE.phoneDisplay}</a>
              </div>
            </div>
          </div>
        )}
      
    </header>
    </>
  );
}
