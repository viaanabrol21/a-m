/** One consistent line-icon set (24px grid, 1.75 stroke) used across the site. */
const paths: Record<string, React.ReactNode> = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  chevron: <path d="M6 9l6 6 6-6" />,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  phone: <path d="M6.6 3.5h2.6l1.4 4.1-2 1.4a12 12 0 006.4 6.4l1.4-2 4.1 1.4v2.6a2 2 0 01-2.2 2A17 17 0 014.5 5.7a2 2 0 012.1-2.2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5l8.5 6.5 8.5-6.5" /></>,
  download: <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19.5h14" />,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  file: <><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></>,
  quote: <path d="M10 7H6.5A2.5 2.5 0 004 9.5V13h5v5H4m16-11h-3.5A2.5 2.5 0 0014 9.5V13h5v5h-5" />,
  cap: <><path d="M2.5 9.5L12 5l9.5 4.5L12 14z" /><path d="M6.5 11.5v4.2c0 1.3 2.5 2.8 5.5 2.8s5.5-1.5 5.5-2.8v-4.2M21.5 9.5v5" /></>,
  users: <><circle cx="9" cy="8.5" r="3.2" /><path d="M3 19.5c.6-3.2 3-5 6-5s5.4 1.8 6 5" /><path d="M15.5 5.6a3.2 3.2 0 010 6M17.5 14.8c1.9.6 3.1 2.2 3.5 4.7" /></>,
  award: <><circle cx="12" cy="9" r="5.5" /><path d="M8.5 13.3L7 21l5-2.5 5 2.5-1.5-7.7" /></>,
  book: <path d="M12 6.5C10 5 7 4.5 3.5 5v13.5C7 18 10 18.5 12 20m0-13.5C14 5 17 4.5 20.5 5v13.5C17 18 14 18.5 12 20m0-13.5V20" />,
  monitor: <><rect x="3" y="4" width="18" height="12" rx="1.8" /><path d="M8 20h8M12 16v4M6.5 11h2.5l1.5-3 2 5 1.5-2h3.5" /></>,
  bed: <path d="M3 18.5V6m0 8.5h18v4m0-4V12a3 3 0 00-3-3h-7v5.5M6.8 11.2a1.8 1.8 0 100-.1" />,
  bus: <><rect x="4.5" y="3.5" width="15" height="14" rx="2.5" /><path d="M4.5 11h15M8 17.5V20M16 17.5V20M8 14.5h.01M16 14.5h.01" /></>,
  trophy: <path d="M7.5 4h9v5a4.5 4.5 0 01-9 0zM7.5 6H4.5v1.5A3 3 0 007.5 10.5M16.5 6h3v1.5a3 3 0 01-3 3M12 13.5V17m-3.5 3.5h7L14.5 17h-5z" />,
  landmark: <path d="M3 9.5L12 4l9 5.5M4.5 20h15M6 10.5v7m4-7v7m4-7v7m4-7v7" />,
  shield: <><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z" /><path d="M8.8 12l2.2 2.2 4.2-4.4" /></>,
  chat: <path d="M4.5 18.5V7a2.5 2.5 0 012.5-2.5h10A2.5 2.5 0 0119.5 7v6.5A2.5 2.5 0 0117 16H8zM8.5 9h7M8.5 12.2h4.5" />,
  handshake: <path d="M2.5 11.5l3.5-4 4 1.5 2.5-1.5 3 .5 6 3.5M2.5 11.5l5 5.5c.8.8 2 .8 2.7 0M21.5 11l-4.6 5.4a2 2 0 01-2.9.1L10.5 13M12.5 7.5L9.6 10a1.6 1.6 0 002.2 2.3l2.2-1.6" />,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8.5 7V5.5A1.5 1.5 0 0110 4h4a1.5 1.5 0 011.5 1.5V7M3 12.5h18" /></>,
  laptop: <><rect x="4.5" y="5" width="15" height="10" rx="1.5" /><path d="M2.5 19h19M10 8.5l-2 2 2 2M14 8.5l2 2-2 2" /></>,
  calculator: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8.5 7h7M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01M8.5 15h.01M12 15h.01M15.5 15v2.5M8.5 18h.01M12 18h.01" /></>,
  chef: <path d="M7 14.5a4 4 0 01-1-7.8 5 5 0 019.6-1.4A4 4 0 0117 14.5zM7 14.5V20h10v-5.5M7 17h10" />,
  pulse: <path d="M2.5 12h4l2-5 3.5 10 2.5-7 1.5 2h5.5" />,
  syringe: <path d="M17 3l4 4M19 5l-9.5 9.5M14.5 5.5l4 4M7.5 13.5l3 3M12 8l-7.5 7.5v4h4L16 12M3 21l1.5-1.5" />,
  scalpel: <path d="M20.5 3.5L9 15l-2.5-2.5L18 1M9 15l-4 6-2-2 4-6.5" />,
  firstaid: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2M12 10.5v6M9 13.5h6" /></>,
  flask: <path d="M9.5 3h5M10.5 3v6L5 18.5A1.7 1.7 0 006.5 21h11a1.7 1.7 0 001.5-2.5L13.5 9V3M7.5 14.5h9" />,
  leaf: <path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15zm0 0c3-4 6-6.5 9.5-8.5" />,
  sparkle: <path d="M12 3c.6 4.6 3.4 7.4 8 8-4.6.6-7.4 3.4-8 8-.6-4.6-3.4-7.4-8-8 4.6-.6 7.4-3.4 8-8z" />,
  play: <path d="M8 5.5v13l10.5-6.5z" />,
  expand: <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />,
  facebook: <path d="M14.5 8.5H16V5.6a19 19 0 00-2.2-.1c-2.2 0-3.7 1.4-3.7 3.9v2.2H7.7v3.2h2.4V21h3v-6.2h2.4l.4-3.2h-2.8V9.7c0-.9.3-1.2 1.4-1.2z" />,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="3.8" /><path d="M17 7h.01" /></>,
  youtube: <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10.5 9.3v5.4l4.5-2.7z" /></>,
  linkedin: <><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 10.5V16M8 7.8v.01M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6s2.2.9 2.2 2.6v3" /></>,
  whatsapp: <path d="M4 20l1.3-4A8.3 8.3 0 1112 20.3a8.3 8.3 0 01-4-1zM9 8.5c0 3.3 3 6.5 6.5 6.5l1-1.6-2-1-.9.9a4.3 4.3 0 01-2.4-2.4l.9-.9-1-2L9.5 7.6c-.3.2-.5.5-.5.9z" />,
};

export default function Icon({
  name, className = "", size = 20, strokeWidth = 1.75,
}: { name: string; className?: string; size?: number; strokeWidth?: number }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {paths[name] ?? paths.sparkle}
    </svg>
  );
}
