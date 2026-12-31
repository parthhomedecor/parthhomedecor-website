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
      className="relative aspect-[16/9] cursor-ew-resize touch-none overflow-hidden rounded-2xl shadow-xl"
    >
      <img src={afterImage} alt="After: TV unit, panels and fancy lights" className="absolute inset-0 h-full w-full object-cover" />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img src={beforeImage} alt="Before: plain bare wall" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-y-0 w-0.5 bg-white" style={{ left: `${position}%` }} />
      <div
        className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#8B4F1F] text-sm font-bold text-white shadow-lg"
        style={{ left: `${position}%` }}
      >
        &lt;&gt;
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-[#1F1916]/85 px-3 py-1.5 text-[10px] font-bold tracking-wider text-white">
        BEFORE • Plain Bare Wall
      </span>
      <span className="absolute bottom-3 right-3 rounded-full bg-[#8B4F1F]/90 px-3 py-1.5 text-[10px] font-bold tracking-wider text-white">
        AFTER • TV Unit + Panels + Fancy Lights
      </span>
    </div>
  );
}
