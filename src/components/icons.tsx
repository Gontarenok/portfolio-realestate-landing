import type { ReactNode } from "react";

type IconProps = {
  className?: string;
};

function IconBase({
  className = "h-8 w-8",
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function IconCertificate({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M12 15l-2 1v4l2-1 2 1v-4l-2-1z" />
      <path d="M9 12H4a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-5" />
      <path d="M9 3v9l3 2 3-2V3" />
    </IconBase>
  );
}

export function IconTransparency({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
      <path d="M8 3h8" strokeWidth={2} />
    </IconBase>
  );
}

export function IconDeals({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <path d="M9 22V12h6v10" />
      <path d="M14 7h4M16 5v4" strokeWidth={2} />
    </IconBase>
  );
}

export function IconLegal({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <path d="M14 2v6h6M9 13h6M9 17h4" />
      <path d="M8 13l1.5 1.5L11 13" strokeWidth={2} />
    </IconBase>
  );
}
