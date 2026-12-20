import React from 'react';
import {
  Tv,
  Wifi,
  Monitor,
  PlayCircle,
  Smartphone,
  Laptop,
  Flame,
  TabletSmartphone,
  Check,
  Download,
  CreditCard,
  KeyRound,
  Film,
  Calendar,
  Star,
  SlidersHorizontal,
  LayoutGrid,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { PRICING_PLANS, PricingPlan } from '../data/plans';
import { HOME_FAQS } from '../data/faqs';
import { HOME_PREVIEW_ARTICLES } from '../data/previewArticles';
import { DownloadPlatformBadges, MiniEmblem } from '../components/BrandAssets';
import { FaqAccordion } from '../components/FaqAccordion';
import { ResponsivePicture } from '../components/ResponsivePicture';
import heroImg from '../assets/images/ibo-player-pro-4k-multi-ecrans.jpg';
import heroWebp from '../assets/images/ibo-player-pro-4k-multi-ecrans.webp';
import heroWebp640 from '../assets/images/ibo-player-pro-4k-multi-ecrans-640.webp';

interface HomePageProps {
  onNavigate: (path: string, hash?: string) => void;
  onSelectPlan: (plan: PricingPlan) => void;
}

const WHY_CHOOSE_CARDS = [
    {
      icon: <Tv className="w-7 h-7 text-[#e50914]" />,
      title: 'Un large choix de chaînes, films et séries',
      description:
        'Profitez d’un vaste catalogue de chaînes TV internationales en direct et d’une sélection actualisée de films et séries récents avec votre abonnement IPTV.',
    },
    {
      icon: <Wifi className="w-7 h-7 text-[#e50914]" />,
      title: 'Streaming fluide en HD et 4K',
      description:
        'Bénéficiez d’une lecture vidéo optimisée en HD, Full HD et 4K UHD avec chargement rapide et serveurs redondants à haute stabilité.',
    },
    {
      icon: <Monitor className="w-7 h-7 text-[#e50914]" />,
      title: 'Compatibilité avec plusieurs appareils',
      description:
        'Utilisez votre abonnement IPTV sur le lecteur IBO Player Pro depuis Smart TV Samsung, LG, Android TV, Fire TV Stick, Apple TV, iOS, Android et PC.',
    },
    {
      icon: <PlayCircle className="w-7 h-7 text-[#e50914]" />,
      title: 'Interface simple et fonctionnalités avancées',
      description:
        'Naviguez facilement dans vos programmes avec guide TV (EPG), fonction Replay (Catch-Up) et classement personnalisé de vos favoris.',
    },
  ];

const DEVICE_CARDS = [
    {
      icon: <Tv className="w-6 h-6 text-[#e50914]" />,
      title: 'Samsung & LG Smart TV',
      subtitle: 'Samsung Smart TV (Tizen OS) et LG webOS',
      description: 'Compatibilité native directe depuis les stores officiels sans boîtier externe.',
    },
    {
      icon: <Monitor className="w-6 h-6 text-[#e50914]" />,
      title: 'Android TV & Box',
      subtitle: 'Sony, Philips, Xiaomi Mi Box, Nvidia Shield',
      description: 'Installation rapide via Google Play Store et décodage matériel fluide.',
    },
    {
      icon: <Flame className="w-6 h-6 text-[#e50914]" />,
      title: 'Amazon Fire TV Stick',
      subtitle: 'Fire TV Stick Lite, HD, 4K, 4K Max et Cube',
      description: 'Emportez vos chaînes et votre vidéothèque sur n’importe quel écran HDMI.',
    },
    {
      icon: <TabletSmartphone className="w-6 h-6 text-[#e50914]" />,
      title: 'Apple TV & iOS',
      subtitle: 'Apple TV HD, Apple TV 4K, iPhone et iPad',
      description: 'Expérience fluide optimisée pour tvOS et iOS via l’App Store officiel.',
    },
    {
      icon: <Smartphone className="w-6 h-6 text-[#e50914]" />,
      title: 'Smartphones & Tablettes',
      subtitle: 'Appareils mobiles Android et iOS',
      description: 'Regardez vos programmes en direct ou à la demande partout en Wi-Fi ou 4G/5G.',
    },
    {
      icon: <Laptop className="w-6 h-6 text-[#e50914]" />,
      title: 'PC Windows & Mac',
      subtitle: 'Windows 10 / 11 et macOS',
      description: 'Visionnez vos playlists sur ordinateur portable ou écran de bureau.',
    },
  ];

const HOW_IT_WORKS_STEPS = [
    {
      step: '1',
      icon: <Download className="w-6 h-6 text-[#e50914]" />,
      title: 'Installez le lecteur IBO Player Pro',
      description:
        'Téléchargez l’application IBO Player Pro sur votre Smart TV, Android TV, Fire TV Stick ou autre appareil compatible (essai gratuit de 7 jours ; licence MAC gérée séparément).',
    },
    {
      step: '2',
      icon: <CreditCard className="w-6 h-6 text-[#e50914]" />,
      title: 'Choisissez votre abonnement IPTV 12 mois',
      description:
        'Sélectionnez l’offre adaptée à vos attentes (Basic, Premium ou VIP) parmi nos formules tarifaires ci-dessus.',
    },
    {
      step: '3',
      icon: <KeyRound className="w-6 h-6 text-[#e50914]" />,
      title: 'Recevez vos identifiants IPTV',
      description:
        'Après validation de votre commande, vous recevez rapidement vos accès M3U ou Xtream Codes par e-mail ou WhatsApp.',
    },
    {
      step: '4',
      icon: <PlayCircle className="w-6 h-6 text-[#e50914]" />,
      title: 'Chargez votre playlist et regardez en 4K',
      description:
        'Importez vos identifiants dans le lecteur IBO Player Pro et profitez immédiatement de vos chaînes, films et séries en HD, Full HD et 4K.',
    },
  ];

const APP_FEATURE_CARDS = [
    {
      icon: <Tv className="w-6 h-6 text-[#e50914]" />,
      title: 'Lecture des chaînes TV',
      description:
        'Accédez à l’ensemble des chaînes disponibles dans votre playlist et zappez instantanément entre les catégories.',
    },
    {
      icon: <Film className="w-6 h-6 text-[#e50914]" />,
      title: 'Films et séries',
      description:
        'Retrouvez et organisez facilement vos contenus VOD avec affiches, résumés et reprise de lecture.',
    },
    {
      icon: <Calendar className="w-6 h-6 text-[#e50914]" />,
      title: 'Guide TV (EPG)',
      description:
        'Consultez les grilles horaires et les informations détaillées des programmes diffusés en temps réel.',
    },
    {
      icon: <Star className="w-6 h-6 text-[#e50914]" />,
      title: 'Gestion des favoris',
      description:
        'Épinglez vos chaînes et séries habituelles pour y accéder en un clic dès l’ouverture du lecteur.',
    },
    {
      icon: <SlidersHorizontal className="w-6 h-6 text-[#e50914]" />,
      title: 'Paramètres de lecture',
      description:
        'Ajustez les options audio, les sous-titres, le format d’écran et le décodeur selon votre téléviseur.',
    },
    {
      icon: <LayoutGrid className="w-6 h-6 text-[#e50914]" />,
      title: 'Navigation intuitive',
      description:
        'Parcourez chaque rubrique sans effort grâce à une interface ergonomique pensée pour la télécommande.',
    },
  ];

export function HomePage({ onNavigate, onSelectPlan }: HomePageProps) {
  const previewArticles = HOME_PREVIEW_ARTICLES;

  return (
    <div className="bg-black text-white">
      {/* 1. HERO SECTION */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white leading-[1.15] tracking-tight">
              IBO Player Pro Abonnement IPTV : nos formules compatibles 12 mois
            </h1>
            <div className="space-y-3 text-sm sm:text-base text-neutral-300 leading-relaxed">
              <p>
                Découvrez nos offres d’<strong className="text-white">abonnement IBO Player Pro</strong> sur 12 mois,
                conçues pour alimenter le lecteur multimédia IBO Player Pro en chaînes TV en direct, films et séries en
                qualité 4K et Full HD.
              </p>
              <p>
                Choisissez parmi nos formules <strong className="text-white">Basic, Premium et VIP</strong> dès 39,99 €
                (service de contenus distinct de la licence MAC du lecteur, activable séparément sur la page Activation),
                compatibles Smart TV, Android TV, Fire TV, Apple TV et iOS avec assistance 7j/7.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#tarifs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', '#tarifs');
                }}
                className="btn-red-gradient text-white text-sm font-semibold px-6 py-3 rounded-lg whitespace-nowrap shrink-0"
              >
                Voir nos offres
              </a>
              <a
                href="/activation"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/activation');
                }}
                className="bg-[#0d0d0d] border border-neutral-600 hover:border-white text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Activer IBO Player Pro
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative bg-black aspect-video flex items-center justify-center">
              <picture className="block w-full h-full">
                <source
                  type="image/webp"
                  srcSet={`${heroWebp640} 640w, ${heroWebp} 1280w`}
                  sizes="(max-width: 1023px) 100vw, 576px"
                />
                <img
                  src={heroImg}
                  alt="Présentation 3D IBO Player Pro sur Smart TV 4K, ordinateur portable et smartphone"
                  width={1280}
                  height={720}
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-contain bg-black"
                />
              </picture>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hero-vignette"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE SECTION (4 CARDS) */}
      <section className="cv-auto max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-16">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Pourquoi choisir nos formules compatibles avec IBO Player Pro ?
          </h2>
          <p className="text-sm text-neutral-400">
            Découvrez les avantages inclus dans nos formules d’abonnement IPTV 4K et Full HD.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-xl bg-[#0c0c0c] border border-neutral-800/90 p-6 text-center flex flex-col items-center hover:border-neutral-700 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-[#1a0607] border border-red-950/60 flex items-center justify-center mb-4">
                {card.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-2.5 leading-snug">{card.title}</h3>
              <p className="text-xs sm:text-[13px] text-neutral-400 leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. DEVICE COMPATIBILITY SECTION (6 CARDS) */}
      <section className="cv-auto max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-16">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Sur quels appareils utiliser votre abonnement compatible IBO Player Pro ?
          </h2>
          <p className="text-sm text-neutral-400">
            Votre abonnement IPTV 12 mois fonctionne avec le lecteur IBO Player Pro sur tous vos écrans connectés.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DEVICE_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-xl bg-[#0c0c0c] border border-neutral-800/90 p-6 text-center flex flex-col items-center hover:border-neutral-700 transition-colors"
            >
              <div className="mb-3.5">{card.icon}</div>
              <h3 className="text-base font-bold text-white">{card.title}</h3>
              <p className="text-xs font-medium text-neutral-300 mt-1.5">{card.subtitle}</p>
              <p className="text-xs text-neutral-400 leading-relaxed mt-2">{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PRICING SECTION (3 RED CARDS IN ONE ROW) */}
      <section id="tarifs" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-20 scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            IBO Player Pro Abonnement 12 mois : tarifs Basic, Premium et VIP
          </h2>
          <p className="text-sm text-neutral-400">
            Comparez nos formules IBO Player Pro sur 12 mois (Basic, Premium et VIP). Vous souhaitez uniquement activer
            la licence de l’application ?{' '}
            <a
              href="/activation"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/activation');
              }}
              className="text-[#ff2b35] hover:underline font-medium"
            >
              Voir l’activation MAC (5 € / 10 €)
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl p-7 sm:p-8 flex flex-col ${
                plan.featured ? 'pricing-card-crimson-featured shadow-2xl shadow-red-950/40' : 'pricing-card-crimson'
              }`}
            >
              <div className="text-center space-y-2.5 pb-6">
                <div className="flex justify-center pb-1">
                  <MiniEmblem />
                </div>
                <p className="text-[11px] font-semibold tracking-wider text-neutral-300 uppercase">{plan.kicker}</p>
                <p className="text-4xl font-extrabold text-white tabular-nums tracking-tight">{plan.price}</p>
                <h3 className="text-sm font-extrabold tracking-wide text-white uppercase pt-1">{plan.name}</h3>
                <p className="text-xs text-neutral-300 leading-relaxed">{plan.subtitle}</p>
              </div>

              <ul className="space-y-3 text-sm text-neutral-100 mb-8 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#ff4d4d] shrink-0 mt-0.5" />
                    <span className="text-[13px] leading-snug">{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectPlan(plan)}
                className="mt-auto w-full py-3 rounded-lg bg-white text-black font-bold text-sm hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                Commencez
              </button>
            </div>
          ))}
        </div>

        {/* Clarification commerciale essentielle : lecteur / activation MAC / abonnements */}
        <div className="mt-8 rounded-xl bg-[#0c0c0c] border border-neutral-800/90 p-5 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs sm:text-[13px] leading-relaxed">
            <div className="space-y-1">
              <p className="font-bold text-white">1. Le lecteur IBO Player Pro</p>
              <p className="text-neutral-400">
                Application multimédia fournie sans chaîne préchargée. Elle sert à lire vos playlists compatibles et
                propose un essai gratuit de 7 jours après installation.
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-white">2. L’activation MAC (licence séparée)</p>
              <p className="text-neutral-400">
                Licence distincte liée à l’adresse MAC de votre appareil, disponible à 5 € (12 mois) ou 10 € (à vie)
                sur{' '}
                <a
                  href="/activation"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/activation');
                  }}
                  className="text-[#ff2b35] hover:underline font-medium"
                >
                  la page Activation
                </a>
                .
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-white">3. Les formules d’abonnement IPTV</p>
              <p className="text-neutral-400">
                Offres de contenus compatibles M3U et Xtream Codes, disponibles en Basic (39,99 €), Premium (49,99 €) et
                VIP (59,99 €) sur 12 mois.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-neutral-800/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <a
              href="/blog/ibo-player-pro-activation-abonnement-differences"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog/ibo-player-pro-activation-abonnement-differences');
              }}
              className="inline-flex items-center gap-1.5 text-[#ff2b35] hover:text-[#ff4d4d] font-medium transition-colors"
            >
              <span>Activation ou abonnement IBO Player Pro : différences clés</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="/blog/ibo-player-pro-playlist-guide-complet"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog/ibo-player-pro-playlist-guide-complet');
              }}
              className="inline-flex items-center gap-1.5 text-[#ff2b35] hover:text-[#ff4d4d] font-medium transition-colors"
            >
              <span>Comprendre les playlists M3U, M3U Plus et Xtream Codes</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS SECTION (4 STEPS) */}
      <section className="cv-auto max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-16">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Comment commander et utiliser votre abonnement IPTV en 4 étapes ?
          </h2>
          <p className="text-sm text-neutral-400">
            Mettre en service votre solution IBO Player Pro IPTV est simple et rapide. Suivez ces 4 étapes pour profiter
            de vos chaînes, films et séries en quelques minutes :
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-xl bg-[#0c0c0c] border border-neutral-800/90 p-6 pt-8 text-center flex flex-col items-center"
            >
              <span className="absolute top-3.5 left-3.5 w-6 h-6 rounded-md bg-[#26090b] border border-red-900/50 text-[#ff4d4d] text-xs font-bold flex items-center justify-center tabular-nums">
                {item.step}
              </span>
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-sm sm:text-[15px] font-bold text-white mb-2.5 leading-snug">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. DOWNLOAD PLATFORM BADGES */}
      <section id="telechargement" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-16 scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2.5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Télécharger l’application IBO Player Pro sur vos appareils
          </h2>
          <p className="text-sm text-neutral-400">
            Retrouvez IBO Player Pro sur les plateformes et appareils compatibles pour profiter d’une expérience de
            lecture adaptée à votre écran.
          </p>
        </div>

        <DownloadPlatformBadges />
      </section>

      {/* 7. APPLICATION FEATURE CARDS (6 CARDS) */}
      <section className="cv-auto max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-16">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Les fonctionnalités du lecteur IBO Player Pro
          </h2>
          <p className="text-sm text-neutral-400">
            Découvrez les principales fonctionnalités d’IBO Player Pro et profitez d’une expérience de lecture fluide et
            intuitive sur vos écrans.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {APP_FEATURE_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-xl bg-[#0c0c0c] border border-neutral-800/90 p-6 text-center flex flex-col items-center hover:border-neutral-700 transition-colors"
            >
              <div className="mb-3.5">{card.icon}</div>
              <h3 className="text-base font-bold text-white mb-2">{card.title}</h3>
              <p className="text-xs sm:text-[13px] text-neutral-400 leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. BLOG PREVIEW SECTION (3 CARDS + RED CTA) */}
      <section className="cv-auto max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-16">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Guides IPTV et tutoriels IBO Player Pro</h2>
          <p className="text-sm text-neutral-400">
            Découvrez nos guides complets pour installer le lecteur IBO Player Pro, le configurer et profiter pleinement
            de votre abonnement IPTV sur tous vos appareils.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewArticles.map((article) => (
            <article
              key={article.slug}
              className="rounded-xl bg-[#0b0b0b] border border-neutral-800/90 overflow-hidden flex flex-col hover:border-neutral-700 transition-colors group"
            >
              <a
                href={`/blog/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${article.slug}`);
                }}
                className="block aspect-[16/10] bg-neutral-950 overflow-hidden"
              >
                <ResponsivePicture
                  src={article.image}
                  alt={article.imageAlt}
                  sizes="(max-width: 767px) 100vw, 380px"
                  widths={[640, 1280]}
                  width={1280}
                  height={720}
                  priority="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </a>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {article.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white leading-snug mb-2.5">
                  <a
                    href={`/blog/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${article.slug}`);
                    }}
                    className="hover:text-[#e50914] transition-colors"
                  >
                    {article.title}
                  </a>
                </h3>

                <p className="text-xs sm:text-[13px] text-neutral-400 leading-relaxed line-clamp-3 mb-5 flex-1">
                  {article.excerpt}
                </p>

                <a
                  href={`/blog/${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${article.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff2b35] hover:text-[#ff4d4d] transition-colors mt-auto"
                >
                  Lire le tutoriel <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="inline-flex items-center gap-2 btn-red-gradient text-white text-sm font-semibold px-6 py-3 rounded-lg"
          >
            Voir tous nos guides et tutoriels <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section id="faq" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 pb-20 scroll-mt-20">
        <FaqAccordion title="Questions fréquentes sur l’abonnement IBO Player Pro" items={HOME_FAQS} />
      </section>
    </div>
  );
}
