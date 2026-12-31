import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";

const logoAsset = "/images/logo_new.png";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "FAQs", to: "/faqs" },
  { label: "Contact", to: "/contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search, location.hash]);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white px-0">
      <nav className="container-luxury flex h-16 items-center justify-between">
        <Link to="/" aria-label="Parth Home Decor home" className="flex shrink-0 items-center">
          <img src={logoAsset} alt="Parth Home Decor" className="h-12 w-auto object-contain lg:h-16" />
        </Link>

        <div className="hidden items-center gap-5 md:flex lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-sm font-medium text-neutral-800 transition-colors hover:text-[#8B4F1F] lg:text-[15.5px]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="tel:+917017237170" className="border-l border-stone-200 pl-3 leading-tight">
            <span className="block text-xs text-neutral-500">For Complaints</span>
            <span className="block text-sm font-bold text-neutral-900 lg:text-base lg:font-semibold">
              +91 7017237170
            </span>
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
          className="rounded-md border border-stone-200 p-2.5 text-neutral-800 md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-stone-200 bg-white md:hidden"
          >
            <div className="container-luxury py-4">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                aria-label="Parth Home Decor home"
                className="mb-3 inline-flex items-center rounded-lg bg-[#FAF4EC] p-2"
              >
                <img src={logoAsset} alt="Parth Home Decor" className="h-12 w-auto object-contain" />
              </Link>
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="block border-b border-stone-100 py-3 text-sm font-medium text-neutral-800 last:border-b-0"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:+917017237170"
                className="mt-3 flex items-center justify-between rounded-lg bg-[#FAF4EC] px-4 py-3"
              >
                <span className="text-xs text-neutral-500">For Complaints</span>
                <span className="text-sm font-bold text-neutral-900">+91 7017237170</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
