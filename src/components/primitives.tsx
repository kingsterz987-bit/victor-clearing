import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  Anchor,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Compass,
  Copy,
  FileCheck,
  Globe,
  Headset,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  PackageCheck,
  Phone,
  Plus,
  Quote,
  Route,
  Send,
  ShieldCheck,
  Ship,
  Truck,
  X,
  type LucideIcon,
} from "lucide-react";
import type { IconKey } from "@/data/site";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/* Icons                                                              */
/* ------------------------------------------------------------------ */

const ICONS: Record<IconKey, LucideIcon> = {
  clock: Clock,
  fileCheck: FileCheck,
  truck: Truck,
  pin: MapPin,
  shield: ShieldCheck,
  route: Route,
  heart: HeartHandshake,
  headset: Headset,
  ship: Ship,
  container: Boxes,
  clipboard: ClipboardList,
  package: PackageCheck,
  phone: Phone,
  mail: Mail,
  chat: MessageCircle,
  copy: Copy,
  send: Send,
  check: CheckCircle2,
  arrowUpRight: ArrowUpRight,
  arrowRight: ArrowRight,
  arrowLeft: ArrowLeft,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  chevronDown: ChevronDown,
  plus: Plus,
  minus: Minus,
  close: X,
  menu: Menu,
  globe: Globe,
  anchor: Anchor,
  compass: Compass,
  quote: Quote,
};

export function Icon({ name, className, strokeWidth = 1.7 }: { name: IconKey; className?: string; strokeWidth?: number }) {
  const Cmp = ICONS[name];
  return <Cmp aria-hidden="true" className={cn("h-5 w-5", className)} strokeWidth={strokeWidth} />;
}

/* ------------------------------------------------------------------ */
/* Responsive image with WebP + JPEG fallback                         */
/* ------------------------------------------------------------------ */

type ImgProps = {
  name: string;
  alt: string;
  /** Classes for the <picture> element (sizing). */
  className?: string;
  /** Classes for the <img> element (object-fit, position, transforms). */
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  width?: number;
  height?: number;
};

const WIDTHS: Record<string, number[]> = {
  "hero-ship": [960, 1600, 2048],
};

export function Img({ name, alt, className, imgClassName, sizes = "100vw", priority = false, width, height }: ImgProps) {
  const widths = WIDTHS[name] ?? [800, 1600];
  const srcSet = widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");

  return (
    <picture className={cn("block", className)}>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <img
        src={`/images/${name}-fallback.jpg`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        draggable={false}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </picture>
  );
}

/* ------------------------------------------------------------------ */
/* Brand mark                                                         */
/* ------------------------------------------------------------------ */

export function Logo({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <span className={cn("inline-flex items-center gap-3 text-white", className)}>
      <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" aria-hidden="true">
        <defs>
          <linearGradient id={`vca-tile-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#145A86" />
            <stop offset="0.55" stopColor="#0B3554" />
            <stop offset="1" stopColor="#071B2D" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="46" height="46" rx="14" fill={`url(#vca-tile-${uid})`} stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        <path d="M10 29a14 14 0 0 1 28 0" fill="none" stroke="#8FC7F2" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M14.5 15.5 24 32l9.5-16.5" fill="none" stroke="#F5A33B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 36.5h17" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="36.5" cy="36.5" r="2.1" fill="#F5A33B" />
      </svg>
      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-display text-[1.02rem] font-extrabold tracking-[0.16em] sm:text-[1.1rem]">VICTORY</span>
        <span className="mt-[0.36rem] text-[0.54rem] font-semibold uppercase tracking-[0.29em] opacity-60 sm:text-[0.58rem]">
          Clearing Agency
        </span>
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll triggers                                                    */
/* ------------------------------------------------------------------ */

export function useInView<T extends Element>(threshold = 0.18, rootMargin = "0px 0px -8% 0px") {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, inView };
}

type RevealVariant = "up" | "fade" | "mask" | "left" | "right";

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  style?: CSSProperties;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-reveal={variant}
      className={cn(inView && "is-visible", className)}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/**
 * Gentle scroll parallax for an image inside a rounded, overflow-hidden frame.
 * The frame must have a defined size (e.g. an aspect ratio).
 */
export function Parallax({
  children,
  className,
  strength = 16,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = node.getBoundingClientRect();
      const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      const offset = Math.max(-1, Math.min(1, progress)) * -strength;
      node.style.setProperty("--py", `${offset.toFixed(1)}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [strength]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <div
        className="h-full w-full will-change-transform"
        style={{ transform: "translate3d(0, var(--py, 0px), 0) scale(1.08)" }}
      >
        {children}
      </div>
    </div>
  );
}
