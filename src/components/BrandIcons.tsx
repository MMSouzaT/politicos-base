type IconProps = { className?: string };

// Glifos simplificados (não são os logotipos oficiais) para uso como
// indicadores de rede social nos links do site.
export function InstagramIcon({ className = "h-4.5 w-4.5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-4.5 w-4.5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M14 8.5h2.5V5.2h-2.7C11.2 5.2 10 6.7 10 9.1v2.1H7.8v3.4H10V21h3.2v-6.4h2.5l.5-3.4h-3v-1.7c0-.7.2-1 1.3-1Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function YoutubeIcon({ className = "h-4.5 w-4.5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="2.5" y="6" width="19" height="12" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10.5 9.5 15 12l-4.5 2.5v-5Z" fill="currentColor" />
    </svg>
  );
}

export function TiktokIcon({ className = "h-4.5 w-4.5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M14.5 3.5c.4 2 1.8 3.4 3.9 3.7v2.6a6.6 6.6 0 0 1-3.9-1.3v6.4a4.9 4.9 0 1 1-4.9-4.9c.3 0 .6 0 .9.1v2.7a2.3 2.3 0 1 0 1.6 2.1V3.5h2.4Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}

export function XIcon({ className = "h-4.5 w-4.5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M5 5 19 19M19 5 5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function WhatsappIcon({ className = "h-4.5 w-4.5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 3.5a8.4 8.4 0 0 0-7.2 12.7L3.5 20.5l4.4-1.2A8.4 8.4 0 1 0 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M9 9.3c-.2.6-.1 1.5.9 2.7 1 1.2 2.1 1.9 3.3 2.2.6.2 1.1 0 1.5-.4l.5-.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
