import { Check } from "lucide-react";

export function CopyToast({ visible, label }: { visible: boolean; label: string }) {
  if (!visible) return null;
  return (
    <div role="status" className="fixed bottom-24 left-1/2 z-[90] -translate-x-1/2 rounded-full border border-[#C48B3B]/30 bg-[#14110F]/95 px-5 py-3 text-sm font-semibold text-white shadow-xl md:bottom-8">
      <span className="flex items-center gap-2"><Check size={15} className="text-[#C48B3B]" />{label} copied</span>
    </div>
  );
}
