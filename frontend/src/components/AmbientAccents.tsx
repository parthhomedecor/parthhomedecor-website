export function AmbientAccents() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.06]">
      <svg className="absolute -left-2 -top-2 h-32 w-32 text-[#C48B3B] sm:h-44 sm:w-44" viewBox="0 0 160 160" fill="none">
        <path d="M12 72V12h60M12 38a26 26 0 0 1 26 26M12 52a12 12 0 0 1 12 12" stroke="currentColor" strokeWidth="1.2" />
        <path d="M28 12v24h24" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg className="absolute -bottom-4 -right-4 h-36 w-36 text-[#C48B3B] sm:h-48 sm:w-48" viewBox="0 0 180 180" fill="none">
        <path d="M168 92v76H92M168 136a32 32 0 0 1-32-32M168 120a16 16 0 0 1-16-16" stroke="currentColor" strokeWidth="1.2" />
        <path d="M144 168v-28h-28" stroke="currentColor" strokeWidth="1" />
      </svg>
      <span className="animate-spin-very-slow absolute right-[18%] top-[14%] text-2xl text-[#C48B3B]">✦</span>
    </div>
  );
}
