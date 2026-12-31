import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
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

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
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
      <Footer />
      <MobileActionBar />
      <LeadQuoteModal />
      <FloatingQuickActions />
      <Analytics/>
    </Router>
  );
}
