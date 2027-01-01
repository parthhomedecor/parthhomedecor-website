import { useRef, useState } from "react";

const beforeImage = "/images/before-after/before.jpg";
const afterImage = "/images/before-after/after.jpg";

export function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);

  const updatePosition = (clientX: number) => {
    const box = containerRef.current?.getBoundingClientRect();
    if (!box) return;
    setPosition(Math.max(0, Math.min(100, ((clientX - box.left) / box.width) * 100)));
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      aria-label="Before and after wall makeover"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      tabIndex={0}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        updatePosition(event.clientX);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) updatePosition(event.clientX);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") setPosition((value) => Math.max(0, value - 2));
        if (event.key === "ArrowRight") setPosition((value) => Math.min(100, value + 2));
      }}
      className="relative aspect-[16/9] max-h-[480px] cursor-ew-resize touch-none overflow-hidden"
    >
      <img src={afterImage} alt="After: TV unit, panels and fancy lights" className="absolute inset-0 h-full w-full object-cover" />
      <span className="absolute left-3 top-3 z-10 rounded-full border border-[#C48B3B]/50 bg-[#14110F]/90 px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-[#F7F4EF]">BEFORE</span>
      <span className="absolute right-3 top-3 z-10 rounded-full border border-[#C48B3B]/50 bg-[#14110F]/90 px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-[#F7F4EF]">AFTER</span>
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img src={beforeImage} alt="Before: plain bare wall" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-y-0 w-px bg-white/90" style={{ left: `${position}%` }} />
      <div
        className="absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-[#14110F] text-sm font-medium text-white"
        style={{ left: `${position}%` }}
      >
        &lt;&gt;
      </div>
    </div>
  );
}
