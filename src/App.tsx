import { getService } from "@/data/site";
import { RouterProvider, useRouter } from "@/lib/router";
import { FloatingContact } from "@/components/FloatingContact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { AboutPage, ContactPage, NotFoundPage, ProcessPage } from "@/pages/CompanyPages";
import { HomePage } from "@/pages/Home";
import { ServiceDetailPage, ServicesPage } from "@/pages/ServicePages";

function SkipLink() {
  return (
    <a
      href="#main"
      className="skip-link"
      onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById("main");
        if (!main) return;
        main.focus({ preventScroll: true });
        main.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "start",
        });
      }}
    >
      Skip to main content
    </a>
  );
}

function AppRoutes() {
  const { pathname } = useRouter();

  let page = <NotFoundPage />;
  if (pathname === "/") page = <HomePage />;
  else if (pathname === "/about") page = <AboutPage />;
  else if (pathname === "/services") page = <ServicesPage />;
  else if (pathname.startsWith("/services/")) {
    const service = getService(pathname.slice("/services/".length));
    if (service) page = <ServiceDetailPage service={service} />;
  } else if (pathname === "/process") page = <ProcessPage />;
  else if (pathname === "/contact") page = <ContactPage />;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <div key={pathname} className="page-enter">
          {page}
        </div>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppRoutes />
    </RouterProvider>
  );
}
