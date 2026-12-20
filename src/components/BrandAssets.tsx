import React from 'react';

export function BrandLogo({ size = 'md', lazy = false }: { size?: 'sm' | 'md' | 'lg'; lazy?: boolean }) {
  const heightClass = size === 'sm' ? 'h-9' : size === 'lg' ? 'h-14' : 'h-12 sm:h-[54px]';
  return (
    <span className="inline-flex items-center select-none shrink-0">
      <picture className="inline-flex items-center shrink-0">
        <source
          type="image/webp"
          srcSet="/assets/logo-ibplayer-pro-112.webp 112w, /assets/logo-ibplayer-pro-224.webp 224w"
          sizes="(max-width: 639px) 48px, 54px"
        />
        <img
          src="/assets/logo-ibplayer-pro-112.png"
          alt="IBO Player Pro"
          width={112}
          height={112}
          loading={lazy ? 'lazy' : 'eager'}
          decoding="async"
          className={`${heightClass} w-auto object-contain shrink-0`}
        />
      </picture>
    </span>
  );
}

export function MiniEmblem() {
  return (
    <span className="inline-flex items-center justify-center select-none" aria-hidden="true">
      <picture className="inline-flex items-center justify-center shrink-0">
        <source type="image/webp" srcSet="/assets/logo-ibplayer-pro-112.webp 112w" sizes="40px" />
        <img
          src="/assets/logo-ibplayer-pro-112.png"
          alt=""
          width={112}
          height={112}
          loading="lazy"
          decoding="async"
          className="h-9 sm:h-10 w-auto object-contain shrink-0"
        />
      </picture>
    </span>
  );
}

export function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.4V14h2.7v8h3.4z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.98.58 3.91 1.67 5.56L2 22l4.55-1.64a10 10 0 0 0 5.49 1.63h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.57 2 12.04 2zm5.82 14.23c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.94-4.37-.15-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.3.38-.43.51-.14.15-.29.31-.13.6.17.29.74 1.22 1.58 1.97 1.09.97 2.01 1.27 2.3 1.42.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19C1.96 8.91 1.96 12.5 1.96 12.5s0 3.59.46 5.31a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95c.46-1.72.46-5.31.46-5.31s0-3.59-.46-5.31zM10 15.72V9.28l5.55 3.22L10 15.72z" />
    </svg>
  );
}

export function PinterestIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.357 9.33-.088-.792-.167-2.01.035-2.875.182-.781 1.176-4.985 1.176-4.985s-.3-.601-.3-1.488c0-1.394.808-2.435 1.814-2.435.855 0 1.268.642 1.268 1.412 0 .86-.548 2.147-.83 3.338-.236.998.501 1.812 1.485 1.812 1.782 0 3.152-1.879 3.152-4.591 0-2.4-1.725-4.079-4.188-4.079-2.853 0-4.528 2.14-4.528 4.351 0 .861.331 1.785.745 2.287a.3.3 0 0 1 .069.288c-.076.316-.244.998-.278 1.137-.043.182-.145.221-.335.133-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm4.25 3.2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4zm5.25-3.2a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3z"
      />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

interface StoreBadge {
  id: string;
  labelTop: string;
  labelMain: string;
  href: string;
  icon: React.ReactNode;
}

const STORE_BADGES: StoreBadge[] = [
  {
    id: 'google-play',
    labelTop: 'DISPONIBLE SUR',
    labelMain: 'Google Play',
    href: 'https://play.google.com/store/apps/details?id=com.ibpro.player',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <path d="M3.5 2.5L14 12L3.5 21.5C3.2 21.1 3 20.6 3 20V4C3 3.4 3.2 2.9 3.5 2.5Z" fill="#22c55e" />
        <path d="M14 12L17.8 8.3L5.4 1.4C4.6 1 3.9 1.6 3.5 2.5L14 12Z" fill="#3b82f6" />
        <path d="M14 12L3.5 21.5C3.9 22.4 4.6 23 5.4 22.6L17.8 15.7L14 12Z" fill="#ef4444" />
        <path d="M17.8 8.3L21 10.1C22.2 10.8 22.2 13.2 21 13.9L17.8 15.7L14 12L17.8 8.3Z" fill="#facc15" />
      </svg>
    ),
  },
  {
    id: 'app-store',
    labelTop: 'Télécharger dans',
    labelMain: 'App Store',
    href: 'https://apps.apple.com/app/ibo-pro-player/id6449647925',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0 text-white" fill="currentColor" aria-hidden="true">
        <path d="M16.37 12.63c-.02-2.18 1.78-3.23 1.86-3.28-1.02-1.48-2.6-1.69-3.16-1.71-1.33-.14-2.62.79-3.3.79-.69 0-1.73-.78-2.85-.76-1.45.02-2.8.85-3.55 2.15-1.53 2.65-.39 6.56 1.09 8.7.73 1.05 1.59 2.22 2.72 2.18 1.1-.04 1.52-.7 2.85-.7 1.32 0 1.71.7 2.86.68 1.18-.02 1.92-1.06 2.64-2.11.84-1.22 1.18-2.41 1.2-2.47-.03-.01-2.34-.9-2.36-3.47zM14.2 6.23c.6-.73 1.01-1.74.9-2.75-.87.04-1.93.58-2.55 1.31-.55.64-1.04 1.67-.91 2.66.97.07 1.96-.49 2.56-1.22z" />
      </svg>
    ),
  },
  {
    id: 'samsung-tv',
    labelTop: 'Samsung',
    labelMain: 'SMART TV',
    href: 'https://www.samsung.com/us/tvs/smart-tv/samsung-tv-apps-detail/?appId=3202410037109',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0 text-[#38bdf8]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="2.5" y="5" width="19" height="12" rx="2" />
        <path d="M8 20h8M12 17v3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'lg-tv',
    labelTop: 'LG webOS',
    labelMain: 'Content Store',
    href: 'https://us.lgappstv.com/main/tvapp/detail?appId=1273942',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#a50034" />
        <path d="M12 6.5v6h4.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="9.2" cy="9.2" r="1" fill="#fff" />
      </svg>
    ),
  },
  {
    id: 'roku-tv',
    labelTop: 'Télécharger sur',
    labelMain: 'Roku TV',
    href: 'https://channelstore.roku.com/details/8699762072e1eef4bc025098951df03d:3c93b597f1f5daea013677d9a1ca7de4/ibo-player-proglobal',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="3" fill="#6b21a8" />
        <path d="M8 15V9h3.2a1.8 1.8 0 0 1 0 3.6H8m2.6 0L13 15" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    id: 'windows-store',
    labelTop: 'Télécharger sur',
    labelMain: 'Windows Store',
    href: 'https://apps.microsoft.com/detail/9MSNK97XPVRK',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0 text-[#38bdf8]" fill="currentColor" aria-hidden="true">
        <path d="M3 5.4L10.8 4.3V11.4H3V5.4ZM11.8 4.1L21 2.8V11.4H11.8V4.1ZM3 12.4H10.8V19.6L3 18.5V12.4ZM11.8 12.4H21V21.1L11.8 19.8V12.4Z" />
      </svg>
    ),
  },
];

export function DownloadPlatformBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3.5 max-w-4xl mx-auto">
      {STORE_BADGES.map((badge) => (
        <a
          key={badge.id}
          href={badge.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[#0d0d0d] border border-neutral-800 hover:border-[#e50914] text-left transition-colors cursor-pointer min-w-[168px]"
        >
          {badge.icon}
          <span className="flex flex-col leading-tight">
            <span className="text-[10px] text-neutral-400 tracking-wide">{badge.labelTop}</span>{' '}
            <span className="text-sm font-bold text-white whitespace-nowrap">{badge.labelMain}</span>
          </span>
          <span className="sr-only"> — Télécharger IBO Player Pro</span>
        </a>
      ))}
    </div>
  );
}

export function PaymentLogos() {
  return (
    <div
      className="payment-grid-3d grid grid-cols-4 gap-2 w-full max-w-[300px]"
      aria-label="Moyens de paiement affichés"
    >
      {/* PayPal */}
      <div className="payment-btn-3d h-9 rounded-lg flex items-center justify-center px-1.5" title="PayPal">
        <svg viewBox="0 0 66 20" className="h-4 w-auto relative z-10" aria-label="PayPal">
          <path
            d="M8.6 3.5h4.3c2.3 0 3.6 1.1 3.3 3.1-.4 2.5-2.1 3.7-4.5 3.7H10l-.8 4.4H6.7l1.9-11.2z"
            fill="#003087"
          />
          <path
            d="M11.6 6.2h3.7c1.9 0 3 1 2.7 2.7-.3 2.1-1.8 3.2-3.9 3.2h-1.4l-.7 3.9H9.8l1.8-9.8z"
            fill="#009CDE"
            opacity="0.95"
          />
          <text x="20" y="13.5" fontFamily="'Poppins', sans-serif" fontWeight="800" fontStyle="italic" fontSize="9.4" fill="#003087">
            Pay
          </text>
          <text x="38" y="13.5" fontFamily="'Poppins', sans-serif" fontWeight="800" fontStyle="italic" fontSize="9.4" fill="#009CDE">
            Pal
          </text>
        </svg>
      </div>

      {/* Mastercard */}
      <div className="payment-btn-3d h-9 rounded-lg flex flex-col items-center justify-center px-1" title="Mastercard">
        <svg viewBox="0 0 40 22" className="h-5 w-auto relative z-10" aria-label="Mastercard">
          <circle cx="15" cy="9.2" r="6.8" fill="#EB001B" />
          <circle cx="25" cy="9.2" r="6.8" fill="#F79E1B" />
          <path d="M20 3.9a6.8 6.8 0 0 1 0 10.6 6.8 6.8 0 0 1 0-10.6z" fill="#FF5F00" />
          <text x="20" y="20.4" textAnchor="middle" fontFamily="'Poppins', sans-serif" fontWeight="700" fontSize="4.6" fill="#231F20">
            mastercard
          </text>
        </svg>
      </div>

      {/* VISA */}
      <div className="payment-btn-3d h-9 rounded-lg flex items-center justify-center px-1.5" title="VISA">
        <svg viewBox="0 0 54 20" className="h-4 w-auto relative z-10" aria-label="VISA">
          <path d="M8.2 5.4h5.6l-1.9 2.3z" fill="#FAA61A" />
          <text
            x="28"
            y="14.5"
            textAnchor="middle"
            fontFamily="'Poppins', sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="12.5"
            letterSpacing="0.4"
            fill="#00579F"
          >
            VISA
          </text>
        </svg>
      </div>

      {/* Maestro */}
      <div className="payment-btn-3d h-9 rounded-lg flex flex-col items-center justify-center px-1" title="Maestro">
        <svg viewBox="0 0 40 22" className="h-5 w-auto relative z-10" aria-label="Maestro">
          <circle cx="15" cy="9.2" r="6.8" fill="#EB001B" />
          <circle cx="25" cy="9.2" r="6.8" fill="#0099DF" />
          <path d="M20 3.9a6.8 6.8 0 0 1 0 10.6 6.8 6.8 0 0 1 0-10.6z" fill="#6C6BBF" />
          <text x="20" y="20.4" textAnchor="middle" fontFamily="'Poppins', sans-serif" fontWeight="700" fontSize="4.8" fill="#231F20">
            maestro
          </text>
        </svg>
      </div>

      {/* Apple Pay */}
      <div className="payment-btn-3d h-9 rounded-lg flex items-center justify-center px-1.5" title="Apple Pay">
        <svg viewBox="0 0 60 22" className="h-4 w-auto relative z-10" aria-label="Apple Pay">
          <path
            d="M15.4 7.6c-.5.6-1.3 1.1-2.1 1-.1-.8.3-1.7.8-2.2.5-.6 1.4-1 2.1-1 .1.8-.3 1.6-.8 2.2zm.8 1.2c-1.2-.1-2.2.7-2.7.7-.6 0-1.4-.6-2.3-.6-1.2 0-2.3.7-2.9 1.8-1.3 2.2-.3 5.4.9 7.1.6.8 1.3 1.8 2.2 1.7.9 0 1.2-.6 2.3-.6 1 0 1.4.6 2.3.6 1 0 1.6-.8 2.2-1.7.7-1 1-2 1-2-.1 0-1.9-.7-1.9-2.8 0-1.8 1.5-2.6 1.5-2.7-.8-1.2-2.1-1.4-2.6-1.5z"
            fill="#000000"
          />
          <text x="24" y="15.2" fontFamily="'Poppins', sans-serif" fontWeight="600" fontSize="10.4" fill="#000000">
            Pay
          </text>
        </svg>
      </div>

      {/* Amazon Pay */}
      <div className="payment-btn-3d h-9 rounded-lg flex items-center justify-center px-1" title="Amazon Pay">
        <svg viewBox="0 0 54 24" className="h-5 w-auto relative z-10" aria-label="Amazon Pay">
          <text x="27" y="12.5" textAnchor="middle" fontFamily="'Poppins', sans-serif" fontWeight="600" fontSize="11.2" fill="#333E48">
            pay
          </text>
          <path
            d="M11 16.5c8.5 4.2 21.5 4.2 30.5.3"
            fill="none"
            stroke="#FF9900"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M39.5 14.8l3.5 1.1-1.3 3.2"
            fill="none"
            stroke="#FF9900"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Google Pay */}
      <div className="payment-btn-3d h-9 rounded-lg flex items-center justify-center px-1.5" title="Google Pay">
        <svg viewBox="0 0 58 22" className="h-4 w-auto relative z-10" aria-label="Google Pay">
          <path d="M19.8 11.2c0-.5 0-.9-.1-1.3h-6.1v2.5h3.5c-.2.8-.6 1.5-1.3 2v1.6h2.1c1.2-1.1 1.9-2.8 1.9-4.8z" fill="#4285F4" />
          <path d="M13.6 17.5c1.7 0 3.2-.6 4.3-1.6l-2.1-1.6c-.6.4-1.3.6-2.2.6-1.7 0-3.1-1.1-3.6-2.7H7.8v1.7c1.1 2.2 3.3 3.6 5.8 3.6z" fill="#34A853" />
          <path d="M10 12.2c-.1-.4-.2-.8-.2-1.2s.1-.8.2-1.2V8.1H7.8c-.5.9-.7 1.9-.7 2.9s.3 2 .7 2.9l2.2-1.7z" fill="#FBBC05" />
          <path d="M13.6 7.1c.9 0 1.8.3 2.5 1l1.8-1.8C16.8 5.2 15.3 4.6 13.6 4.6c-2.5 0-4.7 1.4-5.8 3.5l2.2 1.7c.5-1.5 1.9-2.7 3.6-2.7z" fill="#EA4335" />
          <text x="23" y="14.8" fontFamily="'Poppins', sans-serif" fontWeight="600" fontSize="10.2" fill="#5F6368">
            Pay
          </text>
        </svg>
      </div>

      {/* Stripe */}
      <div className="payment-btn-3d h-9 rounded-lg flex items-center justify-center px-1.5" title="Stripe">
        <svg viewBox="0 0 56 22" className="h-4 w-auto relative z-10" aria-label="Stripe">
          <text
            x="28"
            y="15"
            textAnchor="middle"
            fontFamily="'Poppins', sans-serif"
            fontWeight="800"
            fontSize="12.2"
            letterSpacing="-0.4"
            fill="#32325D"
          >
            stripe
          </text>
        </svg>
      </div>
    </div>
  );
}
