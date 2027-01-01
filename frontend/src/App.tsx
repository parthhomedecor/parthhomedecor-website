import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { trackEvent } from "./utils/analytics";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import RefundCancellationPolicy from "./pages/RefundCancellationPolicy";
import DesignIdeas from "./pages/DesignIdeas";
import Faqs from "./pages/Faqs";
import { SmartQuotationBuilder } from "./components/SmartQuotationBuilder";
import { Analytics } from "@vercel/analytics/react"
import { MobileActionBar } from "./components/MobileActionBar";
import { LeadQuoteModal } from "./components/LeadQuoteModal";
import { FloatingQuickActions } from "./components/FloatingQuickActions";
import { appendWhatsAppSource, captureWhatsAppSource } from "./utils/whatsapp";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { CookieConsent } from "./components/CookieConsent";
import { FestiveExperience } from "./components/FestiveExperience";

function WhatsAppSourceCapture() {
  useEffect(() => {
    captureWhatsAppSource();
  }, []);

  return null;
}

function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }, 0);
    return () => window.clearTimeout(timeout);
  }, [pathname, search, hash]);

  return null;
}

function CanonicalUrl() {
  const { pathname } = useLocation();

  useEffect(() => {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = `https://www.parthhomedecor.in${pathname}`;
    }
  }, [pathname]);

  return null;
}

function RouteAnalytics() {
  const location = useLocation();

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      trackEvent("page_view", {
        page_path: `${location.pathname}${location.search}${location.hash}`,
        page_title: document.title,
      });
    }, 0);
    return () => window.clearTimeout(timeout);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const clickable = event.target.closest<HTMLElement>("a[href], button, input[type='submit']");
      if (!clickable) return;

      const label = (
        clickable.getAttribute("aria-label") ??
        (clickable instanceof HTMLInputElement ? clickable.value : clickable.textContent) ??
        clickable.getAttribute("title") ??
        ""
      ).replace(/\s+/g, " ").trim().slice(0, 120);
      const params = {
        source_page: window.location.pathname,
        button_label: label,
      };

      if (clickable instanceof HTMLAnchorElement) {
        const url = new URL(clickable.href);
        if (url.hostname === "wa.me" && url.pathname.replace(/\/+$/, "") === "/917017237170") {
          const message = url.searchParams.get("text") ?? "";
          const sourcedMessage = appendWhatsAppSource(message);
          if (sourcedMessage !== message) {
            url.searchParams.set("text", sourcedMessage);
            clickable.href = url.toString();
          }
          trackEvent("whatsapp_lead_click", params);
          return;
        }
        if (url.protocol === "tel:") {
          trackEvent("phone_call_click", params);
          return;
        }
        if (
          url.hostname === "maps.google.com" ||
          (url.hostname.endsWith(".google.com") && url.pathname.toLowerCase().includes("/maps")) ||
          (url.hostname === "google.com" && url.pathname.toLowerCase().includes("/maps"))
        ) {
          trackEvent("directions_click", params);
          return;
        }
      }

      const quoteForm =
        clickable.closest<HTMLFormElement>("form[data-analytics-whatsapp]") ??
        (clickable instanceof HTMLButtonElement || clickable instanceof HTMLInputElement
          ? clickable.form
          : null);
      if (quoteForm?.matches("form[data-analytics-whatsapp]")) {
        trackEvent("whatsapp_lead_click", params);
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <CanonicalUrl />
      <WhatsAppSourceCapture />
      <RouteAnalytics />
      <Navbar />
      <RouteContent />
      <Footer />
      <MobileActionBar />
      <LeadQuoteModal />
      <FloatingQuickActions />
      <ScrollProgressBar />
      <CookieConsent />
      <FestiveExperience />
      <Analytics/>
    </Router>
  );
}

function RouteContent() {
  const { pathname } = useLocation();

  return (
    <div className={pathname === "/" ? "" : "pt-24 md:pt-28"}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/estimate" element={<SmartQuotationBuilder />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/refund-cancellation-policy" element={<RefundCancellationPolicy />} />
        <Route path="/design-ideas" element={<DesignIdeas />} />
        <Route path="/faqs" element={<Faqs />} />
      </Routes>
    </div>
  );
}
