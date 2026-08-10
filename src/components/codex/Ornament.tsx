import { cn } from "@/lib/utils";

export function Ornament({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("flex items-center justify-center gap-3 text-crimson/70", className)}
    >
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-current sm:w-24" />
      <svg width="34" height="34" viewBox="0 0 40 40" className="opacity-90">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="20" cy="20" r="12" />
          <circle cx="20" cy="20" r="6" />
          <path d="M20 4 L20 36 M4 20 L36 20 M9 9 L31 31 M31 9 L9 31" opacity="0.5" />
        </g>
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-current sm:w-24" />
    </div>
  );
}

export function Sigil({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className={cn("animate-sigil text-crimson", className)}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="50" cy="50" r="46" opacity="0.5" />
        <circle cx="50" cy="50" r="34" />
        <path d="M50 16 L79 68 L21 68 Z" opacity="0.7" />
        <path d="M50 84 L21 32 L79 32 Z" opacity="0.7" />
        <circle cx="50" cy="50" r="10" opacity="0.8" />
      </g>
    </svg>
  );
}
