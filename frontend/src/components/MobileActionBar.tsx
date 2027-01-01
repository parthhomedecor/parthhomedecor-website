import { Link } from "react-router-dom";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[40] grid h-14 grid-cols-3 border-t border-stone-200 bg-white shadow-[0_-8px_24px_rgba(31,25,22,.08)] md:hidden">
      <a href="tel:+917017237170" className="flex items-center justify-center gap-2 px-2 py-3 text-xs font-semibold text-[#1F1916]">
        <Phone size={16} /> Call
      </a>
      <a href="https://wa.me/917017237170" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 border-x border-stone-200 px-2 py-3 text-xs font-semibold text-[#8B4F1F]">
        <MessageCircle size={16} /> WhatsApp
      </a>
      <Link to="/#book-visit" className="btn-gold-shimmer flex items-center justify-center gap-2 bg-[#8B4F1F] px-2 py-3 text-xs font-semibold text-white">
        <CalendarCheck size={16} /> Book Visit
      </Link>
    </div>
  );
}
