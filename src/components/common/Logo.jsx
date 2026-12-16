const Logo = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect width="32" height="32" rx="9" fill="#0e1726" />
    <path d="M10 8.5h8.2L22 12.3V23a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 9 23V10a1.5 1.5 0 0 1 1-1.5Z" fill="#fff" />
    <path d="M18.2 8.5V12a.3.3 0 0 0 .3.3H22" fill="#cdd7fb" />
    <path d="m12.6 18.4 2 2 3.9-4.2" stroke="#2150e8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default Logo;
