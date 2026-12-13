export const Logo = ({ className = "h-10 w-10" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="31" fill="#4A1D2F" />
    <path d="M12 30 L32 14 L52 30" fill="none" stroke="#FBCFE8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 30 V48 M46 30 V48 M14 48 H50" stroke="#FBCFE8" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M32 44c-6-4-9-8-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 4-3 8-9 12z" fill="#FB7185" />
    <path d="M32 29c-1 3 0 6 2 8" stroke="#FFF7F8" strokeWidth="1.4" fill="none" strokeLinecap="round" />
  </svg>
);

export const Instagram = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);

export const Facebook = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v6h4v-6h3l.5-4h-3.5V9c0-.6.4-1 1-1z" />
  </svg>
);

export const TikTok = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M16.6 3c.3 2.3 1.7 3.8 4 4v3.2c-1.5.1-2.8-.4-4-1.2v6.3c0 4-3.5 6.5-7 5.6-4.3-1.1-5.3-6.8-1.6-9.1 1.1-.7 2.4-.9 3.6-.7v3.4c-.4-.1-.9-.2-1.3-.1-1.5.3-2.2 2.1-1.2 3.3 1.2 1.4 3.6.7 3.6-1.4V3h3.9z" />
  </svg>
);

export const DoorDash = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M23 9.6C22.3 8.2 20.9 7.3 19.3 7.3H2.4a.6.6 0 0 0-.4 1l3.1 3.1c.3.3.7.5 1.1.5h12.6a1.5 1.5 0 0 1 0 3H8.4a.6.6 0 0 0-.4 1l3.1 3.1c.3.3.7.5 1.1.5h6.9c4.5 0 6.9-5.3 3.9-8.9z" />
  </svg>
);

export const Petal = ({ className = "", style }) => (
  <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true">
    <path d="M20 3C30 10 34 22 20 37 6 22 10 10 20 3z" fill="#FB7185" opacity=".85" />
    <path d="M20 8c2 8 1 18-1 26" stroke="#FFE4E6" strokeWidth="1" fill="none" />
  </svg>
);
