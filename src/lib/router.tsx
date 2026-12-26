import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

type LocationState = { pathname: string; search: string; hash: string };
type RouterValue = LocationState & { navigate: (to: string, options?: { replace?: boolean }) => void };

const RouterContext = createContext<RouterValue | null>(null);

function normalizePath(pathname: string) {
  /* Treat "/index.html" and trailing slashes as the directory root. */
  let trimmed = (pathname || "/").replace(/\/+$/, "");
  if (trimmed === "") return "/";
  trimmed = trimmed.replace(/\/index\.html$/i, "");
  return trimmed === "" ? "/" : trimmed;
}

function readLocation(): LocationState {
  return {
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  };
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToHash(hash: string) {
  if (!hash) return;
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return;
  let attempts = 0;
  const step = () => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      return;
    }
    if (attempts < 30) {
      attempts += 1;
      requestAnimationFrame(step);
    }
  };
  requestAnimationFrame(step);
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState<LocationState>(() =>
    typeof window === "undefined" ? { pathname: "/", search: "", hash: "" } : readLocation(),
  );

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    if (window.location.hash) scrollToHash(window.location.hash);

    const onPop = () => {
      setLoc(readLocation());
      if (window.location.hash) {
        scrollToHash(window.location.hash);
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const url = new URL(to, window.location.origin);
    const next: LocationState = {
      pathname: normalizePath(url.pathname),
      search: url.search,
      hash: url.hash,
    };
    const currentPath = normalizePath(window.location.pathname);
    const sameDocument = next.pathname === currentPath && next.search === window.location.search;
    const href = `${url.pathname}${url.search}${url.hash}`;

    if (options?.replace) window.history.replaceState({}, "", href);
    else window.history.pushState({}, "", href);

    setLoc(next);

    if (sameDocument && next.hash) {
      scrollToHash(next.hash);
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    if (next.hash) scrollToHash(next.hash);
  }, []);

  const value = useMemo<RouterValue>(() => ({ ...loc, navigate }), [loc, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used inside RouterProvider");
  return ctx;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string };

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (rest.target && rest.target !== "_self") return;
    if (/^(https?:|mailto:|tel:)/.test(to)) return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
