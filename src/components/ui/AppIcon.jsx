const ICONS = {
    play: <path d="M8 5v14l11-7L8 5Z" fill="currentColor" stroke="none" />,
    pause: <><path d="M7 5h4v14H7z" fill="currentColor" stroke="none" /><path d="M14 5h4v14h-4z" fill="currentColor" stroke="none" /></>,
    volume: <><path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7.5 7.5 0 0 1 0 10" /></>,
    muted: <><path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="m17 9 5 5m0-5-5 5" /></>,
    fullscreen: <path d="M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5" />,
    rewind: <><path d="M8 7H4V3" /><path d="M4.5 7.5A8 8 0 1 1 4 16" /></>,
    forward: <><path d="M16 7h4V3" /><path d="M19.5 7.5A8 8 0 1 0 20 16" /></>,
    speed: <><path d="M4 18a8 8 0 1 1 16 0" /><path d="m12 14 4-4" /><circle cx="12" cy="18" r="1" fill="currentColor" /></>,
    episodes: <><path d="M6 5h15M6 12h15M6 19h15" /><circle cx="3" cy="5" r=".8" fill="currentColor" /><circle cx="3" cy="12" r=".8" fill="currentColor" /><circle cx="3" cy="19" r=".8" fill="currentColor" /></>,
    next: <><path d="m7 5 10 7L7 19V5Z" /><path d="M19 5v14" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    chevronDown: <path d="m6 9 6 6 6-6" />,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6" /><circle cx="12" cy="7.5" r=".8" fill="currentColor" stroke="none" /></>,
    volumeMuted: <><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="m16 9 5 5m0-5-5 5" /></>,
    check: <path d="m5 12.5 4.2 4.2L19.5 6.5" />,
    star: <path d="m12 3 2.75 5.58 6.16.9-4.46 4.34 1.05 6.13L12 17.05l-5.5 2.9 1.05-6.13-4.46-4.34 6.16-.9L12 3Z" />,
    sparkle: <><path d="M12 2.5c.6 4.1 2.9 6.4 7 7-4.1.6-6.4 2.9-7 7-.6-4.1-2.9-6.4-7-7 4.1-.6 6.4-2.9 7-7Z" /><path d="M19 15.5c.25 1.7 1.3 2.75 3 3-1.7.25-2.75 1.3-3 3-.25-1.7-1.3-2.75-3-3 1.7-.25 2.75-1.3 3-3Z" /></>,
    copy: <><rect x="8" y="8" width="11" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2" /></>,
    download: <><path d="M12 3v11m0 0 4-4m-4 4-4-4" /><path d="M5 20h14" /></>,
    adsOff: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M7 14v-4h3v4m-3-2h3m3-2h2a2 2 0 0 1 0 4h-2v-4Z" /><path d="m3 3 18 18" /></>,
    filmReel: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="7" r="1.5" /><circle cx="17" cy="12" r="1.5" /><circle cx="12" cy="17" r="1.5" /><circle cx="7" cy="12" r="1.5" /><circle cx="12" cy="12" r="1" /></>,
    badge4k: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M6.5 9v3h3m0-3v6m4-6v6m0-3 3-3m-3 3 3 3" /></>,
    devices: <><rect x="3" y="4" width="13" height="11" rx="1.5" /><path d="M8 19h3m-1.5-4v4" /><rect x="15" y="9" width="6" height="11" rx="1.5" /></>,
    subtitles: <><path d="M4 5h16v11H8l-4 3V5Z" /><path d="M8 9h3m2 0h3m-8 3h5m2 0h1" /></>,
    pencil: <><path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z" /><path d="m14 7 3 3" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    trash: <><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13" /><path d="M10 11v5m4-5v5" /></>,
    party: <><path d="m4 20 4-12 8 8-12 4Z" /><path d="m9 7 1-4m5 8 5-1m-7-4 3-3m2 10 3 2" /></>,
};

function AppIcon({ name, className = "h-5 w-5", filled = false }) {

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

export default AppIcon;
