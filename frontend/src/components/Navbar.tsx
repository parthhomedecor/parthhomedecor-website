import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { ScrollProgress } from "./Reveal";

const logoAsset = "/images/logo_new.png";
const productColumns = [
  {
    title: "Wall Panels",
    links: [
      '10" PVC Wall Panels',
      '6" WPC Louvers (23mm/17mm)',
      '5.5" Charcoal Panels',
      "Fluted Panels",
      "PU Stone",
    ],
  },
  {
    title: "Sheets & Ceilings",
    links: [
      "UV Marble Sheets",
      "UV Rolls & Wallpapers",
      "PVC / Hotstamp / WPC Ceilings",
      "Glass Mosaic & PVC Tiles",
    ],
  },
  {
    title: "Modular & Lights",
    links: [
      "Modular Kitchens",
      "Modular Wardrobes",
      "HDHMR & Hardware",
      "LED Profile, COB & Fancy Lights",
      "French Molding & Golden Patti",
    ],
  },
] as const;

const serviceLinks = [
  { label: "60+ Design Samples Gallery", to: "/services", isNew: true },
  { label: "4-Step Instant Quotation", to: "/estimate" },
  { label: "Wall & Ceiling Makeovers (1–3 Days)", to: "/services" },
  { label: "Modular Kitchen & Wardrobe Execution", to: "/services" },
  { label: "Commercial, Hospital & GeM Projects", to: "/about" },
] as const;

const directLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "FAQs", to: "/faqs" },
  { label: "Contact", to: "/contact" },
] as const;

type DropdownName = "products" | "services";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownName | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<DropdownName | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setMobileAccordion(null);
    setActiveDropdown(null);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 8);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!activeDropdown) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveDropdown(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [activeDropdown]);

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  const directLinkClass = (active: boolean) =>
    `relative whitespace-nowrap px-1 py-2 text-sm font-medium transition-colors lg:text-[15px] ${
      active ? "text-[#8B4F1F]" : "text-[#1F1916] hover:text-[#8B4F1F]"
    }`;

  const renderDropdown = (name: DropdownName, label: string, active: boolean) => (
    <div
      className="relative"
      onMouseEnter={() => setActiveDropdown(name)}
      onMouseLeave={() => setActiveDropdown((current) => current === name ? null : current)}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={activeDropdown === name}
        onClick={() => setActiveDropdown(name)}
        className={`${directLinkClass(active)} inline-flex items-center gap-1.5`}
      >
        {label} <ChevronDown size={15} className={`transition-transform ${activeDropdown === name ? "rotate-180" : ""}`} />
        {active && <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#8B4F1F]" />}
      </button>
      <AnimatePresence>
        {activeDropdown === name && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={`absolute top-full z-[70] rounded-2xl border border-[#E8DDD0] bg-white shadow-2xl ${
              name === "products"
                ? "left-1/2 w-[min(760px,calc(100vw-32px))] -translate-x-1/2"
                : "left-1/2 w-[min(390px,calc(100vw-32px))] -translate-x-1/2"
            }`}
          >
            {name === "products" ? (
              <>
                <div className="grid gap-5 p-5 sm:grid-cols-3 sm:p-6">
                  {productColumns.map((column) => (
                    <div key={column.title}>
                      <h3 className="mb-3 border-b border-[#E8DDD0] pb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8B4F1F]">
                        {column.title}
                      </h3>
                      <ul className="space-y-1">
                        {column.links.map((item) => (
                          <li key={item}>
                            <Link
                              role="menuitem"
                              to="/products"
                              onClick={() => setActiveDropdown(null)}
                              className="block rounded-lg px-2 py-2 text-sm leading-snug text-[#1F1916] transition hover:bg-[#FAF4EC] hover:text-[#8B4F1F]"
                            >
                              {item}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <Link
                  to="/products"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-center justify-between rounded-b-2xl border-t border-[#E8DDD0] bg-[#FAF4EC] px-6 py-4 text-sm font-bold text-[#8B4F1F] transition hover:bg-[#F1E5D6]"
                >
                  View All 26+ Products <span aria-hidden="true">→</span>
                </Link>
              </>
            ) : (
              <ul className="p-3">
                {serviceLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      role="menuitem"
                      to={item.to}
                      onClick={() => setActiveDropdown(null)}
                      className="flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#1F1916] transition hover:bg-[#FAF4EC] hover:text-[#8B4F1F]"
                    >
                      {item.label}
                      {"isNew" in item && item.isNew && (
                        <span className="ml-2 animate-pulse rounded-full bg-[#C48B3B] px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-[#1F1916]">
                          NEW
                        </span>
                      )}
                      {"isNew" in item && item.isNew && (
                        <span className="animate-pulse rounded-full bg-[#C48B3B] px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-[#1F1916]">
                          NEW
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const toggleMobileAccordion = (name: DropdownName) =>
    setMobileAccordion((current) => current === name ? null : name);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[#E8DDD0] px-0 transition-colors duration-200 ${
        scrolled ? "bg-white/95 shadow-sm backdrop-blur-md" : "bg-white"
      }`}
    >
      <nav className="container-luxury flex h-16 items-center justify-between gap-3">
        <Link to="/" aria-label="Parth Home Decor home" className="flex shrink-0 items-center">
          <img src={logoAsset} alt="Parth Home Decor" className="h-12 w-auto object-contain lg:h-16" />
        </Link>

        <div className="hidden items-center gap-3 md:flex xl:gap-5">
          {directLinks.slice(0, 1).map((link) => (
            <Link key={link.to} to={link.to} className={directLinkClass(isActive(link.to))}>
              {link.label}
              {isActive(link.to) && <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#8B4F1F]" />}
            </Link>
          ))}
          {renderDropdown("products", "Products", isActive("/products"))}
          {renderDropdown("services", "Services", isActive("/services"))}
          {directLinks.slice(1).map((link) => (
            <Link key={link.to} to={link.to} className={directLinkClass(isActive(link.to))}>
              {link.label}
              {isActive(link.to) && <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#8B4F1F]" />}
            </Link>
          ))}
          <Link
            to="/estimate"
            className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition lg:text-sm ${
              isActive("/estimate")
                ? "bg-[#6E3D16] text-white"
                : "bg-[#8B4F1F] text-white hover:bg-[#6E3D16]"
            }`}
          >
            Get Instant Quote
          </Link>
        </div>

        <a
          href="tel:+917017237170"
          className="hidden whitespace-nowrap rounded-full border border-[#E8DDD0] bg-[#FAF4EC] px-3 py-2 text-[11px] font-semibold leading-tight text-[#1F1916] transition hover:border-[#C48B3B] lg:inline-flex xl:px-4 xl:text-xs"
        >
          Free Consultation <span className="mx-1 text-[#C48B3B]">•</span> +91 7017237170
        </a>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Toggle menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((value) => !value)}
          className="rounded-md border border-[#E8DDD0] p-2.5 text-[#1F1916] md:hidden"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <ScrollProgress />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[#E8DDD0] bg-white md:hidden"
          >
            <div className="container-luxury max-h-[calc(100dvh-4rem)] overflow-y-auto py-4">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                aria-label="Parth Home Decor home"
                className="mb-3 inline-flex items-center rounded-lg bg-[#FAF4EC] p-2"
              >
                <img src={logoAsset} alt="Parth Home Decor" className="h-12 w-auto object-contain" />
              </Link>
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="block border-b border-[#E8DDD0] py-3 text-sm font-medium text-[#1F1916]"
              >
                Home
              </Link>
              {(["products", "services"] as const).map((name) => (
                <div key={name} className="border-b border-[#E8DDD0]">
                  <button
                    type="button"
                    aria-expanded={mobileAccordion === name}
                    onClick={() => toggleMobileAccordion(name)}
                    className="flex w-full items-center justify-between py-3 text-left text-sm font-semibold text-[#1F1916]"
                  >
                    {name === "products" ? "Products" : "Services"}
                    <ChevronDown size={16} className={`transition-transform ${mobileAccordion === name ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {mobileAccordion === name && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        {name === "products" ? (
                          <div className="grid grid-cols-2 gap-1 pb-3">
                            {productColumns.flatMap((column) => column.links).map((item) => (
                              <Link
                                key={item}
                                to="/products"
                                onClick={() => setMobileOpen(false)}
                                className="rounded-lg px-3 py-2 text-xs text-[#5C5148] hover:bg-[#FAF4EC]"
                              >
                                {item}
                              </Link>
                            ))}
                          </div>
                        ) : (
                          <div className="pb-3">
                            {serviceLinks.map((item) => (
                              <Link
                                key={item.label}
                                to={item.to}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-lg px-3 py-2 text-xs text-[#5C5148] hover:bg-[#FAF4EC]"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              {directLinks.slice(1).map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-[#E8DDD0] py-3 text-sm font-medium text-[#1F1916]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/estimate"
                onClick={() => setMobileOpen(false)}
                className="mt-3 block rounded-lg bg-[#8B4F1F] px-4 py-3 text-center text-sm font-bold text-white"
              >
                Get Instant Quote
              </Link>
              <a
                href="tel:+917017237170"
                className="mt-3 block rounded-lg bg-[#FAF4EC] px-4 py-3 text-center text-sm font-semibold text-[#1F1916]"
              >
                Free Consultation • +91 7017237170
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
