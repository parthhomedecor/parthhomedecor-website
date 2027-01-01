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
      '10" & 12" PVC Wall Panels',
      '6" & 6.5" WPC Louvers (17 / 23 / 24 mm)',
      '5" & 5.5" Charcoal Panels',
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
  { label: "60+ Design Samples Gallery", to: "/services" },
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
  const [dropdownTop, setDropdownTop] = useState(80);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHomeRoute = location.pathname === "/";
  const lightNav = isHomeRoute && !scrolled;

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
      active
        ? lightNav ? "text-[#E5C998]" : "text-[#9A743B]"
        : lightNav ? "text-white/85 hover:text-white" : "text-[#14110F] hover:text-[#6E655D]"
    }`;

  const renderDropdown = (name: DropdownName, label: string, active: boolean) => (
    <div
      className="relative"
      onMouseEnter={(event) => {
        const trigger = event.currentTarget.querySelector("button");
        if (trigger) setDropdownTop(trigger.getBoundingClientRect().bottom);
        setActiveDropdown(name);
      }}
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
      {activeDropdown === name && (
        <motion.div
          role="menu"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.1, ease: "easeOut" }}
          style={{ top: dropdownTop }}
          className={`fixed left-1/2 z-[60] -translate-x-1/2 rounded-sm border border-[#14110F]/10 bg-[#F7F4EF] shadow-lg ${
            name === "products"
              ? "w-[min(760px,calc(100vw-32px))]"
              : "w-[min(390px,calc(100vw-32px))]"
          }`}
        >
            {name === "products" ? (
              <>
                <div className="grid gap-5 p-5 sm:grid-cols-3 sm:p-6">
                  {productColumns.map((column) => (
                    <div key={column.title}>
                      <h3 className="mb-3 border-b border-[#14110F]/10 pb-2 text-xs font-medium uppercase tracking-[0.14em] text-[#6E655D]">
                        {column.title}
                      </h3>
                      <ul className="space-y-1">
                        {column.links.map((item) => (
                          <li key={item}>
                            <Link
                              role="menuitem"
                              to="/products"
                              onClick={() => setActiveDropdown(null)}
                              className="block px-2 py-2 text-sm leading-snug text-[#14110F] transition hover:bg-white hover:text-[#6E655D]"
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
                  className="flex items-center justify-between border-t border-[#14110F]/10 px-6 py-4 text-sm font-medium text-[#14110F] transition hover:bg-white"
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
                      className="flex items-center justify-between gap-3 px-3 py-3 text-sm font-medium text-[#14110F] transition hover:bg-white hover:text-[#6E655D]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
        </motion.div>
      )}
    </div>
  );

  const toggleMobileAccordion = (name: DropdownName) =>
    setMobileAccordion((current) => current === name ? null : name);

  return (
    <header
      className={`${
        isHomeRoute ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-50 w-full border-b px-0 transition-colors duration-300 ${
        lightNav
          ? "border-transparent bg-[#14110F]/10 text-white backdrop-blur-sm"
          : "border-[#14110F]/10 bg-[#F7F4EF]/95 text-[#14110F] shadow-sm backdrop-blur-md"
      }`}
    >
      <nav className="container-luxury grid h-20 grid-cols-[auto_1fr_auto] items-center gap-3">
        <Link
          to="/"
          aria-label="Parth Home Decor home"
          className={`flex shrink-0 items-center ${
            lightNav
              ? "rounded-lg bg-[#F7F4EF]/95 px-2.5 py-1 backdrop-blur-sm"
              : ""
          }`}
        >
          <img
            src={logoAsset}
            alt="Parth Home Decor"
            className={`h-11 w-auto object-contain sm:h-12 ${
              lightNav ? "brightness-0" : "grayscale"
            }`}
          />
        </Link>

        <div className="hidden items-center justify-center gap-4 lg:flex xl:gap-6">
          <Link to="/" className={directLinkClass(isActive("/"))}>Home</Link>
          {renderDropdown("products", "Products", isActive("/products"))}
          {renderDropdown("services", "Services", isActive("/services"))}
          <Link
            to="/estimate"
            className={directLinkClass(isActive("/estimate"))}
          >
            Estimate
          </Link>
          <Link to="/about" className={directLinkClass(isActive("/about"))}>About</Link>
          <Link to="/contact" className={directLinkClass(isActive("/contact"))}>Contact</Link>
        </div>

        <div className="hidden items-center justify-end gap-5 lg:flex">
          <a
            href="tel:+917017237170"
            className={`whitespace-nowrap text-sm transition ${
              lightNav ? "text-white/85 hover:text-white" : "text-[#14110F] hover:text-[#6E655D]"
            }`}
          >
            +91 7017237170
          </a>
          <Link
            to="/#book-visit"
            className={`whitespace-nowrap border px-4 py-2.5 text-sm transition ${
              lightNav
                ? "border-white/50 text-white hover:bg-white/10"
                : "border-[#14110F]/20 text-[#14110F] hover:border-[#B88A44]"
            }`}
          >
            Book Visit
          </Link>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Toggle menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((value) => !value)}
          className={`ml-auto border p-2.5 lg:hidden ${
            lightNav ? "border-white/40 text-white" : "border-[#14110F]/15 text-[#14110F]"
          }`}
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
            className="overflow-hidden border-t border-[#14110F]/10 bg-[#F7F4EF] lg:hidden"
          >
            <div className="container-luxury max-h-[calc(100dvh-5rem)] overflow-y-auto py-4">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                aria-label="Parth Home Decor home"
                className="mb-3 inline-flex items-center border border-[#14110F]/10 bg-white p-2"
              >
                <img
                  src={logoAsset}
                  alt="Parth Home Decor"
                  className="h-12 w-auto object-contain grayscale"
                />
              </Link>
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="block border-b border-[#14110F]/10 py-3 text-sm font-medium text-[#14110F]"
              >
                Home
              </Link>
              {(["products", "services"] as const).map((name) => (
                <div key={name} className="border-b border-[#14110F]/10">
                  <button
                    type="button"
                    aria-expanded={mobileAccordion === name}
                    onClick={() => toggleMobileAccordion(name)}
                    className="flex w-full items-center justify-between py-3 text-left text-sm font-semibold text-[#14110F]"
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
                                className="px-3 py-2 text-xs text-[#6E655D] hover:bg-white"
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
                                className="block px-3 py-2 text-xs text-[#6E655D] hover:bg-white"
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
                  className="block border-b border-[#14110F]/10 py-3 text-sm font-medium text-[#14110F]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/#book-visit"
                onClick={() => setMobileOpen(false)}
                className="block border-b border-[#14110F]/10 py-3 text-sm font-medium text-[#14110F]"
              >
                Estimate
              </Link>
              <Link
                to="/estimate"
                onClick={() => setMobileOpen(false)}
                className="mt-4 block border border-[#14110F]/20 px-4 py-3 text-center text-sm font-medium text-[#14110F]"
              >
                Book Visit
              </Link>
              <a
                href="tel:+917017237170"
                className="mt-3 block px-4 py-2 text-center text-sm text-[#6E655D]"
              >
                +91 7017237170
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
