/** What you see once a window lights up. Different rooms repeat through the year. */
export function Interior({ day }: { day: number }) {
  const props = { viewBox: "0 0 56 64", "aria-hidden": true, className: "h-full max-h-20 w-auto" };
  switch ((day * 3 + Math.floor(day / 7)) % 6) {
    case 0:
      return (
        <svg {...props}>
          <path d="M18 44h24l-4 20H22z" fill="#C4472F" />
          <path d="M30 44C28 28 16 26 12 14c13 2 18 12 18 23 0-15 6-25 17-31 2 15-8 26-15 38z" fill="#1F6B57" />
        </svg>
      );
    case 1:
      return (
        <svg {...props}>
          <path d="M14 64V30L12 12l10 8h10l10-8-2 18c8 8 8 24 6 34z" fill="#2A1E58" />
          <circle cx="22" cy="28" r="2.5" fill="#FFD25E" />
          <circle cx="33" cy="28" r="2.5" fill="#FFD25E" />
        </svg>
      );
    case 2:
      return (
        <svg {...props}>
          <path d="M17 6h22l10 24H7z" fill="#E8703F" />
          <path d="M26 30h4v28h-4zM15 58h26v6H15z" fill="#6B2C48" />
        </svg>
      );
    case 3:
      return (
        <svg {...props}>
          <path d="M4 58h48v6H4z" fill="#6B2C48" />
          <path d="M8 26h9v32H8z" fill="#1D5670" />
          <path d="M18 18h8v40h-8z" fill="#C4472F" />
          <path d="M27 30h7v28h-7z" fill="#4A3A8C" />
          <path d="M37 27l8-3 9 32-8 3z" fill="#1F6B57" />
        </svg>
      );
    case 4:
      return (
        <svg {...props}>
          <circle cx="28" cy="20" r="11" fill="#6B2C48" />
          <path d="M6 64c0-20 9-30 22-30s22 10 22 30z" fill="#1D5670" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M8 34h32v18a12 12 0 0 1-12 12h-8A12 12 0 0 1 8 52z" fill="#C4472F" />
          <path d="M40 40h5a6 6 0 0 1 0 12h-5" fill="none" stroke="#C4472F" strokeWidth="4" />
          <path d="M18 27c-4-5 4-8 0-14M29 27c-4-5 4-8 0-14" fill="none" stroke="#6B2C48" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}
