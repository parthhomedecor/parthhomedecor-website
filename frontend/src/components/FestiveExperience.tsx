import { useEffect, useState } from "react";

export function FestiveExperience() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ist = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
    const [, month, day] = ist.split("-").map(Number);
    let name: string | null = null;
    if ((month === 12 && day >= 30) || (month === 1 && day <= 3)) name = "New Year";
    else if (month === 1 && day >= 25 && day <= 26) name = "Republic Day";
    else if (month === 8 && day >= 14 && day <= 15) name = "Independence Day";
    if (name) setActive(name);
  }, []);

  useEffect(() => {
    if (!active) return;
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:30;pointer-events:none;opacity:.35";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight * 0.7,
      vx: (Math.random() - 0.5) * 1.2,
      vy: 0.4 + Math.random() * 1.1,
      r: 1 + Math.random() * 2,
    }));
    let frame = 0;
    const started = performance.now();
    const draw = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        ctx.beginPath();
        ctx.fillStyle = `rgba(196,139,59,${Math.max(0, 1 - (now - started) / 3000)})`;
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fill();
      });
      if (now - started < 3000) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    const timeout = window.setTimeout(() => canvas.remove(), 3100);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      canvas.remove();
    };
  }, [active]);

  return null;
}
