import React, { useId } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  FACEBOOK_NAME,
  FACEBOOK_URL,
  GMAIL_COMPOSE_URL,
  INSTAGRAM_NAME,
  INSTAGRAM_URL,
  PINTEREST_NAME,
  PINTEREST_URL,
  SUPPORT_EMAIL,
  TIKTOK_NAME,
  TIKTOK_URL,
  YOUTUBE_NAME,
  YOUTUBE_URL,
} from '../data/contact';
import { TikTokIcon } from './BrandAssets';

function FacebookBrandIcon({ className = 'w-[19px] h-[19px]' }: { className?: string }) {
  const clipId = `fb-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="10.5" />
        </clipPath>
      </defs>
      <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
      <path
        clipPath={`url(#${clipId})`}
        d="M13.5 23v-8.4h2.8l.4-3.2h-3.2V9.3c0-.9.3-1.6 1.6-1.6h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V23h3.4z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function YouTubeBrandIcon({ className = 'w-[19px] h-[19px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0.5 24 24" className={className} aria-hidden="true">
      <path
        d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19C1.96 8.91 1.96 12.5 1.96 12.5s0 3.59.46 5.31a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95c.46-1.72.46-5.31.46-5.31s0-3.59-.46-5.31z"
        fill="#FF0000"
      />
      <path d="M10 15.72V9.28l5.55 3.22L10 15.72z" fill="#FFFFFF" />
    </svg>
  );
}

function PinterestBrandIcon({ className = 'w-[19px] h-[19px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12.017" cy="12.017" r="9.6" fill="#FFFFFF" />
      <path
        d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.357 9.33-.088-.792-.167-2.01.035-2.875.182-.781 1.176-4.985 1.176-4.985s-.3-.601-.3-1.488c0-1.394.808-2.435 1.814-2.435.855 0 1.268.642 1.268 1.412 0 .86-.548 2.147-.83 3.338-.236.998.501 1.812 1.485 1.812 1.782 0 3.152-1.879 3.152-4.591 0-2.4-1.725-4.079-4.188-4.079-2.853 0-4.528 2.14-4.528 4.351 0 .861.331 1.785.745 2.287a.3.3 0 0 1 .069.288c-.076.316-.244.998-.278 1.137-.043.182-.145.221-.335.133-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z"
        fill="#E60023"
      />
    </svg>
  );
}

function InstagramBrandIcon({ className = 'w-[19px] h-[19px]' }: { className?: string }) {
  const gradId = `ig-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f09433" />
          <stop offset="25%" stopColor="#e6683c" />
          <stop offset="50%" stopColor="#dc2743" />
          <stop offset="75%" stopColor="#cc2366" />
          <stop offset="100%" stopColor="#bc1888" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="21" height="21" rx="5.8" fill={`url(#${gradId})`} />
      <g transform="translate(3 3) scale(0.75)">
        <path
          fill="#FFFFFF"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.4a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"
        />
      </g>
    </svg>
  );
}

function TikTokBrandIcon({ className = 'w-[19px] h-[19px]' }: { className?: string }) {
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`} aria-hidden="true">
      <TikTokIcon className="absolute inset-0 w-full h-full text-[#25F4EE] -translate-x-[0.8px] -translate-y-[0.6px]" />
      <TikTokIcon className="absolute inset-0 w-full h-full text-[#FE2C55] translate-x-[0.8px] translate-y-[0.6px]" />
      <TikTokIcon className="relative w-full h-full text-white" />
    </span>
  );
}

function GmailBrandIcon({ className = 'w-[19px] h-[19px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M3.5 19.5h3v-7.625L2 8.5V18a1.5 1.5 0 0 0 1.5 1.5z" />
      <path fill="#34A853" d="M17.5 19.5h3A1.5 1.5 0 0 0 22 18V8.5l-4.5 3.375V19.5z" />
      <path fill="#EA4335" d="M6.5 11.875v-6L12 10l5.5-4.125v6L12 16l-5.5-4.125z" />
      <path fill="#C5221F" d="M2 6.5v2l4.5 3.375V5.875L5.2 4.9A2 2 0 0 0 2 6.5z" />
      <path fill="#FBBC05" d="M22 6.5v2l-4.5 3.375V5.875l1.3-.975A2 2 0 0 1 22 6.5z" />
    </svg>
  );
}

interface SocialPlatformItem {
  id: 'facebook' | 'youtube' | 'pinterest' | 'instagram' | 'tiktok';
  platform: string;
  directoryLabel: string;
  role: string;
  accountName: string;
  url: string;
  ariaLabel: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  hoverBorderClass: string;
  opticalScaleClass?: string;
}

const OFFICIAL_SOCIAL_PLATFORMS: readonly SocialPlatformItem[] = [
  {
    id: 'facebook',
    platform: 'Facebook',
    directoryLabel: 'Page Facebook',
    role: 'Page officielle',
    accountName: FACEBOOK_NAME,
    url: FACEBOOK_URL,
    ariaLabel: `Page Facebook officielle ${FACEBOOK_NAME} (nouvel onglet)`,
    title: `Facebook — ${FACEBOOK_NAME}`,
    icon: FacebookBrandIcon,
    hoverBorderClass: 'hover:border-[#1877F2]/55',
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    directoryLabel: 'Chaîne YouTube',
    role: 'Chaîne officielle',
    accountName: YOUTUBE_NAME,
    url: YOUTUBE_URL,
    ariaLabel: `Chaîne YouTube officielle ${YOUTUBE_NAME} (nouvel onglet)`,
    title: `YouTube — ${YOUTUBE_NAME}`,
    icon: YouTubeBrandIcon,
    hoverBorderClass: 'hover:border-[#FF0000]/55',
    opticalScaleClass: 'scale-[1.08]',
  },
  {
    id: 'pinterest',
    platform: 'Pinterest',
    directoryLabel: 'Profil Pinterest',
    role: 'Profil officiel',
    accountName: PINTEREST_NAME,
    url: PINTEREST_URL,
    ariaLabel: `Profil Pinterest officiel ${PINTEREST_NAME} (nouvel onglet)`,
    title: `Pinterest — ${PINTEREST_NAME}`,
    icon: PinterestBrandIcon,
    hoverBorderClass: 'hover:border-[#E60023]/55',
    opticalScaleClass: 'scale-[1.02]',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    directoryLabel: 'Compte Instagram',
    role: 'Compte officiel',
    accountName: INSTAGRAM_NAME,
    url: INSTAGRAM_URL,
    ariaLabel: `Compte Instagram officiel ${INSTAGRAM_NAME} (nouvel onglet)`,
    title: `Instagram — ${INSTAGRAM_NAME}`,
    icon: InstagramBrandIcon,
    hoverBorderClass: 'hover:border-[#E1306C]/55',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    directoryLabel: 'Compte TikTok',
    role: 'Compte officiel',
    accountName: TIKTOK_NAME,
    url: TIKTOK_URL,
    ariaLabel: `Compte TikTok officiel ${TIKTOK_NAME} (nouvel onglet)`,
    title: `TikTok — ${TIKTOK_NAME}`,
    icon: TikTokBrandIcon,
    hoverBorderClass: 'hover:border-neutral-500',
    opticalScaleClass: 'scale-[1.02]',
  },
];

const FOCUS_RING_CLASS =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e50914]';

export function FooterSocialLinks() {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-neutral-400">Réseaux &amp; e-mail</p>
      <div className="grid grid-cols-6 gap-2 lg:gap-1 xl:gap-1.5 max-w-[280px] sm:max-w-[268px] xl:max-w-[258px]">
        {OFFICIAL_SOCIAL_PLATFORMS.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.ariaLabel}
              title={item.title}
              className={`group inline-flex items-center justify-center aspect-square w-full rounded-full bg-[#111113] border border-neutral-800 hover:bg-[#18181b] ${item.hoverBorderClass} transition-colors duration-150 ${FOCUS_RING_CLASS}`}
            >
              <Icon
                className={`w-[19px] h-[19px] lg:w-4 lg:h-4 xl:w-[19px] xl:h-[19px] ${item.opticalScaleClass ?? ''}`}
              />
            </a>
          );
        })}
        <a
          href={GMAIL_COMPOSE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Envoyer un e-mail via Gmail à ${SUPPORT_EMAIL} (nouvel onglet)`}
          title={`Gmail — ${SUPPORT_EMAIL}`}
          className={`group inline-flex items-center justify-center aspect-square w-full rounded-full bg-[#111113] border border-neutral-800 hover:bg-[#18181b] hover:border-[#EA4335]/55 transition-colors duration-150 ${FOCUS_RING_CLASS}`}
        >
          <GmailBrandIcon className="w-[19px] h-[19px] lg:w-4 lg:h-4 xl:w-[19px] xl:h-[19px] scale-[1.04]" />
        </a>
      </div>
    </div>
  );
}

export function ContactSocialSection() {
  return (
    <div className="pt-5 border-t border-neutral-900 space-y-3">
      <div className="space-y-0.5">
        <p className="text-sm font-semibold text-white">Réseaux sociaux officiels</p>
        <p className="text-xs text-neutral-400">
          Retrouvez les comptes vérifiés d’IBO Player Pro.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {OFFICIAL_SOCIAL_PLATFORMS.map((item, index) => {
          const Icon = item.icon;
          const isLastOdd = index === OFFICIAL_SOCIAL_PLATFORMS.length - 1;
          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.ariaLabel}
              title={item.title}
              className={`group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-[#0c0c0e] border border-neutral-800/90 hover:bg-[#131316] ${item.hoverBorderClass} transition-colors duration-150 ${FOCUS_RING_CLASS} ${isLastOdd ? 'sm:col-span-2' : ''}`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#161619] border border-white/[0.08] shrink-0 transition-colors duration-150 group-hover:bg-[#1c1c20]">
                  <Icon className={`w-[19px] h-[19px] ${item.opticalScaleClass ?? ''}`} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-white leading-tight truncate">
                    {item.platform}
                  </span>
                  <span className="block text-xs text-neutral-400 leading-tight mt-0.5 truncate">
                    {item.role}
                  </span>
                </span>
              </span>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-neutral-500 shrink-0 transition-colors duration-150 group-hover:text-neutral-200"
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}

export function AboutSocialCards() {
  return (
    <>
      {OFFICIAL_SOCIAL_PLATFORMS.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            title={item.title}
            className={`group flex items-center justify-between gap-3 rounded-lg bg-[#080809] border border-neutral-800/85 px-3.5 py-3 hover:bg-[#121215] ${item.hoverBorderClass} transition-colors duration-150 ${FOCUS_RING_CLASS}`}
          >
            <span className="flex items-center gap-3 min-w-0">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#161619] border border-white/[0.08] shrink-0 transition-colors duration-150 group-hover:bg-[#1c1c20]">
                <Icon className={`w-[19px] h-[19px] ${item.opticalScaleClass ?? ''}`} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-white leading-tight truncate">
                  {item.directoryLabel}
                </span>
                <span className="block text-xs text-neutral-400 leading-tight mt-0.5 truncate">
                  {item.accountName}
                </span>
              </span>
            </span>
            <ArrowUpRight
              className="w-3.5 h-3.5 text-neutral-500 shrink-0 transition-colors duration-150 group-hover:text-neutral-200"
              aria-hidden="true"
            />
          </a>
        );
      })}
    </>
  );
}

export function SocialLinkStrip({ label = 'Réseaux sociaux officiels' }: { label?: string }) {
  return (
    <div className="pt-4 border-t border-neutral-800/75 space-y-2.5">
      <p className="text-xs font-medium text-neutral-400">{label}</p>
      <div className="flex flex-wrap items-center gap-2">
        {OFFICIAL_SOCIAL_PLATFORMS.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.ariaLabel}
              title={item.title}
              className={`group inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[#09090b] border border-neutral-800/90 hover:bg-[#131316] ${item.hoverBorderClass} transition-colors duration-150 ${FOCUS_RING_CLASS}`}
            >
              <Icon className={`w-[18px] h-[18px] shrink-0 ${item.opticalScaleClass ?? ''}`} />
              <span className="text-[13px] font-medium text-neutral-200 group-hover:text-white whitespace-nowrap transition-colors duration-150">
                {item.platform}
              </span>
              <ArrowUpRight
                className="w-3 h-3 text-neutral-500 shrink-0 transition-colors duration-150 group-hover:text-neutral-300"
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}
