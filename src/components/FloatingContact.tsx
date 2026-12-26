import { DEFAULT_WHATSAPP_MESSAGE, whatsappUrl } from "@/data/site";
import { Icon } from "./primitives";

/**
 * Compact floating WhatsApp control. Icon-only so it never covers card content
 * on smaller screens; an accessible name describes it for assistive technology.
 */
export function FloatingContact() {
  return (
    <a
      href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Victory Clearing Agency on WhatsApp — available 24/7, Monday to Sunday"
      title="Chat on WhatsApp — available 24/7"
      className="group fixed bottom-5 right-5 z-40 hidden h-[54px] w-[54px] place-items-center rounded-full border border-white/25 bg-navy/88 text-white shadow-[0_18px_44px_-16px_rgba(3,17,30,.75)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:border-amber/60 hover:bg-navy sm:bottom-7 sm:right-7 min-[700px]:grid"
    >
      <span className="relative grid h-10 w-10 place-items-center rounded-full bg-amber text-navy shadow-[0_8px_20px_-8px_rgba(245,163,59,.9)]">
        <span className="ping-soft absolute inset-0 rounded-full border border-amber/70" aria-hidden="true" />
        <Icon name="chat" className="relative h-[19px] w-[19px]" strokeWidth={2} />
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-white/15 bg-navy/92 px-3.5 py-2 text-[11.5px] font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 lg:block"
      >
        Chat on WhatsApp · 24/7
      </span>
    </a>
  );
}
