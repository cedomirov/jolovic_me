import type { ReactNode } from "react";

type P = { className?: string; strokeWidth?: number };

/** Line icons drawn on a 24px grid, stroked with the current text color. */
function Line({ className = "size-6", strokeWidth = 2, children }: P & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`shrink-0 ${className}`}
    >
      {children}
    </svg>
  );
}

export const PhoneIcon = (p: P) => (
  <Line {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </Line>
);

export const ViberIcon = (p: P) => (
  <Line {...p}>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    <path d="M9 9.5c.5 2.5 2.5 4.5 5 5l1-1.2 2 .9v1.3c-4 .5-9-4.5-8.5-8.5h1.3l.9 2Z" />
  </Line>
);

export const WhatsAppIcon = (p: P) => (
  <Line {...p}>
    <path d="M3 21l1.6-4.8A9 9 0 1 1 8 19.6Z" />
    <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l.8-1.6-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2Z" />
  </Line>
);

export const InstagramIcon = (p: P) => (
  <Line {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </Line>
);

export const CheckIcon = (p: P) => (
  <Line strokeWidth={3.5} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Line>
);

export const ChevronIcon = (p: P) => (
  <Line strokeWidth={2.5} {...p}>
    <path d="m6 9 6 6 6-6" />
  </Line>
);

export const SpeechIcon = (p: P) => (
  <Line {...p}>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    <path d="M8 12h.01M12 12h.01M16 12h.01" />
  </Line>
);

export const LettersIcon = (p: P) => (
  <Line {...p}>
    <path d="M4 18 9 6l5 12M5.7 14h6.6" />
    <path d="M20 18v-6.5a2.5 2.5 0 0 0-5 0M15 15.5a2.5 2.5 0 0 0 5 0" />
  </Line>
);

export const BookIcon = (p: P) => (
  <Line {...p}>
    <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z" />
  </Line>
);

export const BulbIcon = (p: P) => (
  <Line {...p}>
    <path d="M9 18h6M10 22h4" />
    <path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2Z" />
  </Line>
);

export const TargetIcon = (p: P) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1" />
  </Line>
);

export const StarIcon = (p: P) => (
  <Line {...p}>
    <path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9Z" />
  </Line>
);

export const FamilyIcon = (p: P) => (
  <Line {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M17 14a4.5 4.5 0 0 1 4.5 4.5" />
  </Line>
);

export const ScreenIcon = (p: P) => (
  <Line {...p}>
    <rect x="2" y="4" width="20" height="13" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </Line>
);

export const PinIcon = (p: P) => (
  <Line {...p}>
    <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" />
    <circle cx="12" cy="9" r="2.5" />
  </Line>
);

/** Logo mark: a coral speech bubble with three dots. */
export function LogoMark({ className = "size-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={`shrink-0 ${className}`}>
      <path
        d="M24 4C12.4 4 4 11.6 4 21.5c0 5.4 2.5 10 6.6 13.2L9 43.5l9.4-5.3c1.8.4 3.7.6 5.6.6 11.6 0 20-7.6 20-17.3S35.6 4 24 4Z"
        fill="#ff6b57"
      />
      <circle cx="15.5" cy="21.5" r="3" fill="#fff" />
      <circle cx="24" cy="21.5" r="3" fill="#ffc23d" />
      <circle cx="32.5" cy="21.5" r="3" fill="#fff" />
    </svg>
  );
}
