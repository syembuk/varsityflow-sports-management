import type { SVGProps } from "react";

export function VarsityFlowMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 42 42"
      fill="none"
      className={className}
      {...props}
    >
      <path d="M21 2.8 37.5 9v11.2c0 9.1-6.2 15.1-16.5 19C10.7 35.3 4.5 29.3 4.5 20.2V9L21 2.8Z" fill="currentColor" />
      <path d="m12.2 13.1 8.6 16.4 9-16.4h-5.3l-3.8 7.6-3.6-7.6h-4.9Z" fill="var(--brand-navy)" />
      <path d="M27.3 13.1h4.8l-9.8 16.4h-3.5l8.5-16.4Z" fill="var(--brand-cyan)" />
    </svg>
  );
}

export function VarsityFlowBrand({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="#top"
      aria-label="VarsityFlow home"
      className="inline-flex items-center gap-2.5 text-current"
    >
      <VarsityFlowMark className="h-9 w-9 text-brand-lime" />
      {!compact && (
        <span className="font-display text-[15px] font-semibold tracking-[0.04em]">
          VARSITY<span className="text-brand-lime">FLOW</span>
        </span>
      )}
    </a>
  );
}