import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  HelpCircle,
  Home,
  KeyRound,
  ListVideo,
  Mail,
  Monitor,
  Tv,
  Wrench,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/BrandAssets';
import { SocialLinkStrip } from '../components/SocialLinks';
import { FaqAccordion } from '../components/FaqAccordion';
import { HELP_CENTER_FAQS } from '../data/faqs';
import { SUPPORT_EMAIL, WHATSAPP_URL } from '../data/contact';

interface HelpCenterPageProps {
  onNavigate: (path: string, hash?: string) => void;
}

interface GuideLinkItem {
  slug: string;
  label: string;
  summary: string;
}

const QUICK_SECTIONS = [
  { id: 'installation', label: '1. Installation', icon: Download },
  { id: 'activation', label: '2. Activation MAC', icon: KeyRound },
  { id: 'playlist', label: '3. Playlists M3U', icon: ListVideo },
  { id: 'compatibilite', label: '4. Compatibilité', icon: Monitor },
  { id: 'depannage', label: '5. Dépannage', icon: Wrench },
  { id: 'faq', label: '6. FAQ', icon: HelpCircle },
  { id: 'support', label: '7. Support 7j/7', icon: Mail },
];

const INSTALLATION_GUIDES: GuideLinkItem[] = [
  {
    slug: 'comment-telecharger-ibo-player-pro-smart-tv',
    label: 'Comment télécharger IBO Player Pro pour Smart TV ?',
    summary: 'Accéder aux boutiques officielles Samsung Tizen et LG webOS.',
  },
  {
    slug: 'telecharger-ibo-player-pro-pour-smart-tv',
    label: 'Télécharger IBO Player Pro pour Smart TV : guide complet',
    summary: 'Prérequis réseau, vérification de version et premier lancement.',
  },
  {
    slug: 'telecharger-ibo-player-pro-android-pratique',
    label: 'Télécharger IBO Player Pro sur Android : guide pratique',
    summary: 'Installation sur smartphone, tablette Android et Google Play.',
  },
  {
    slug: 'ibo-player-pro-apk-android-tv-installation',
    label: 'IBO Player Pro APK Android TV : installation et configuration',
    summary: 'Mise en place sur Android TV, Google TV, Mi Box et Nvidia Shield.',
  },
  {
    slug: 'ibo-player-pro-apk-telechargement-installation',
    label: 'IBO Player Pro APK : guide de téléchargement et d’installation',
    summary: 'Bonnes pratiques et sécurité sur Fire TV Stick et boîtiers Android.',
  },
  {
    slug: 'application-ibo-player-pro-tout-savoir',
    label: 'Application IBO Player Pro : tout ce qu’il faut savoir',
    summary: 'Présentation générale du lecteur, interface et essai gratuit de 7 jours.',
  },
];

const ACTIVATION_GUIDES: GuideLinkItem[] = [
  {
    slug: 'ibo-player-pro-activation-guide-etape-par-etape',
    label: 'Activation IBO Player Pro : guide complet étape par étape',
    summary: 'Procédure complète pour activer la licence liée à votre adresse MAC.',
  },
  {
    slug: 'ibo-player-pro-code-trouver-utiliser',
    label: 'Code et adresse MAC IBO Player Pro : où les trouver ?',
    summary: 'Localiser votre MAC Address et votre Device Key en quelques secondes.',
  },
  {
    slug: 'ibo-player-pro-activation-abonnement-differences',
    label: 'Activation, abonnement et différences à comprendre',
    summary: 'Comparer la licence du lecteur (5 € / 10 €) et les formules 12 mois.',
  },
  {
    slug: 'ibo-player-pro-activation-paypal-paiement',
    label: 'Activation et paiement sécurisé : points à vérifier',
    summary: 'Contrôles avant validation et confirmation de licence numérique.',
  },
  {
    slug: 'ibo-player-pro-configuration-conseils-utilisation',
    label: 'Guide de configuration et conseils d’utilisation',
    summary: 'Réglages lecteur, lecteurs internes/externes et fluidité vidéo.',
  },
];

const PLAYLIST_GUIDES: GuideLinkItem[] = [
  {
    slug: 'ibo-player-pro-playlist-guide-complet',
    label: 'Playlist IBO Player Pro : guide complet des formats',
    summary: 'Différences entre M3U, M3U Plus, API Xtream Codes et guide EPG XMLTV.',
  },
  {
    slug: 'ajouter-configurer-playlist-ibo-player-pro',
    label: 'Comment ajouter et configurer une playlist sur IBO Player Pro ?',
    summary: 'Saisie des identifiants sur le portail web via MAC et Device Key.',
  },
  {
    slug: 'changer-mettre-a-jour-playlist-ibo-player-pro',
    label: 'Comment changer ou mettre à jour sa playlist ?',
    summary: 'Actualiser les chaînes, gérer plusieurs listes et protéger par PIN.',
  },
];

const COMPATIBILITY_PLATFORMS = [
  {
    title: 'Samsung & LG Smart TV',
    detail: 'Installation directe depuis Samsung Smart Hub (Tizen OS) et LG Content Store (webOS).',
  },
  {
    title: 'Android TV & Google TV',
    detail: 'Téléviseurs Sony, Philips, TCL et boîtiers Xiaomi Mi Box ou Nvidia Shield.',
  },
  {
    title: 'Amazon Fire TV Stick',
    detail: 'Compatible Fire TV Stick Lite, HD, 4K, 4K Max et Fire TV Cube.',
  },
  {
    title: 'Apple TV, iPhone & iPad',
    detail: 'Application dédiée sur App Store pour tvOS et iOS / iPadOS.',
  },
  {
    title: 'Roku TV & Streaming Stick',
    detail: 'Disponible sur le Roku Channel Store officiel selon la région.',
  },
  {
    title: 'PC Windows & macOS',
    detail: 'Application de bureau via Microsoft Store (Windows) et version macOS.',
  },
];

const COMPATIBILITY_GUIDES: GuideLinkItem[] = [
  {
    slug: 'ibo-player-pro-pour-smart-tv-compatibilite',
    label: 'IBO Player Pro pour Smart TV : guide de compatibilité',
    summary: 'Systèmes TV supportés, performances matérielles et recommandations.',
  },
  {
    slug: 'ibo-pro-player-tv-installation-utilisation',
    label: 'IBO Pro Player TV : installation et prise en main',
    summary: 'Navigation à la télécommande et gestion des favoris sur grand écran.',
  },
  {
    slug: 'ibo-tv-player-pro-presentation-utilisation',
    label: 'IBO TV Player Pro : présentation et utilisation',
    summary: 'Vue d’ensemble des menus Live TV, Films, Séries et paramètres.',
  },
  {
    slug: 'ibo-player-pro-tv-configuration-application',
    label: 'IBO Player Pro TV : comment bien configurer l’application ?',
    summary: 'Réglages audio/sous-titres, format de flux et contrôle parental.',
  },
  {
    slug: 'ibo-pro-smart-player-compatibilite-fonctionnement',
    label: 'IBO Pro Smart Player : compatibilité et fonctionnement',
    summary: 'Usage multi-écrans : une licence MAC par appareil activé.',
  },
];

const TROUBLESHOOTING_CHECKS = [
  {
    title: 'Écran bloqué après 7 jours',
    detail: 'Vérifiez si la période d’essai gratuite est terminée ; une activation MAC (12 mois ou à vie) est alors requise.',
  },
  {
    title: 'Message « Playlist non chargée »',
    detail: 'Contrôlez l’orthographe de l’URL M3U ou des identifiants Xtream Codes et relancez la synchronisation.',
  },
  {
    title: 'Coupures ou mise en mémoire tampon',
    detail: 'Privilégiez un câble Ethernet RJ45 ou un réseau Wi-Fi 5 GHz stable (25 Mb/s+ recommandés pour la 4K).',
  },
  {
    title: 'Licence non reconnue après paiement',
    detail: 'Fermez complètement l’application sur votre téléviseur puis redémarrez-la afin d’actualiser le statut MAC.',
  },
];

const TROUBLESHOOTING_GUIDES: GuideLinkItem[] = [
  {
    slug: 'resoudre-problemes-activation-ibo-player-pro',
    label: 'Comment résoudre les problèmes d’activation IBO Player Pro ?',
    summary: 'Erreurs d’adresse MAC, changement de téléviseur et délai d’activation.',
  },
  {
    slug: 'playlist-ibo-player-pro-erreurs-solutions',
    label: 'Playlist IBO Player Pro : erreurs courantes et solutions',
    summary: 'Diagnostiquer les chaînes inactives, l’EPG manquant ou les flux lents.',
  },
  {
    slug: 'ibo-player-pro-francais-guide-utilisation',
    label: 'IBO Player Pro en français : guide de prise en main',
    summary: 'Changer la langue de l’interface et retrouver chaque option du menu.',
  },
];

const FAQ_RELATED_GUIDES: GuideLinkItem[] = [
  {
    slug: 'ibo-player-pro-questions-frequentes-conseils',
    label: 'IBO Player Pro : questions fréquentes, réponses et conseils',
    summary: 'Synthèse complète des interrogations courantes sur le lecteur.',
  },
  {
    slug: 'ibo-player-pro-gratuit-essai-payant',
    label: 'IBO Player Pro gratuit : ce qui est gratuit et ce qui est payant',
    summary: 'Comprendre les 7 jours d’essai, la licence MAC et les offres tierces.',
  },
  {
    slug: 'ibo-pro-player-gratuit-options-disponibles',
    label: 'IBO Pro Player gratuit : comprendre les options disponibles',
    summary: 'Tester le lecteur avant activation et éviter les versions modifiées.',
  },
  {
    slug: 'atlas-pro-et-ibo-player-pro-differences',
    label: 'Atlas Pro et IBO Player Pro : comprendre les différences',
    summary: 'Distinguer une application lectrice d’un fournisseur de contenus.',
  },
];

export function HelpCenterPage({ onNavigate }: HelpCenterPageProps) {
  const handleInternalLink = (e: React.MouseEvent, path: string, hash?: string) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  const renderGuideList = (items: GuideLinkItem[]) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      {items.map((item) => (
        <a
          key={item.slug}
          href={`/blog/${item.slug}`}
          onClick={(e) => handleInternalLink(e, `/blog/${item.slug}`)}
          className="group rounded-xl bg-[#0c0c0c] border border-neutral-800/90 hover:border-[#e50914] p-4 flex items-start justify-between gap-3 transition-colors"
        >
          <div className="space-y-1 min-w-0">
            <h3 className="text-sm sm:text-[15px] font-bold text-white group-hover:text-[#ff2b35] transition-colors leading-snug">
              {item.label}
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">{item.summary}</p>
          </div>
          <ArrowRight
            className="w-4 h-4 text-neutral-500 group-hover:text-[#ff2b35] shrink-0 mt-1 transition-colors"
            aria-hidden="true"
          />
        </a>
      ))}
    </div>
  );

  return (
    <div className="bg-black text-white min-h-[75vh]">
      {/* Breadcrumb bar */}
      <div className="border-b border-neutral-900 bg-[#050505]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs sm:text-[13px] text-neutral-400">
            <a
              href="/"
              onClick={(e) => handleInternalLink(e, '/')}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Accueil</span>
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
            <span aria-current="page" className="text-[#ff2b35] font-semibold">
              Centre d’aide
            </span>
          </nav>
        </div>
      </div>

      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-14">
        {/* Hero Header & Quick Navigation */}
        <header className="space-y-6">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff2b35]">
              Documentation &amp; Assistance — iboplayerpro.store
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Centre d’aide IBO Player Pro
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Retrouvez ici les réponses essentielles pour installer, activer et configurer{' '}
              <strong className="text-white">IBO Player Pro</strong> sur vos écrans, ainsi que des accès directs vers nos
              tutoriels détaillés et notre assistance client 7j/7.
            </p>
          </div>

          <div className="rounded-xl bg-[#0c0c0c] border border-neutral-800 p-4 sm:p-5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              <strong className="text-white">Rappel important :</strong> IBO Player Pro est exclusivement un{' '}
              <strong className="text-white">lecteur multimédia</strong> livré sans aucune chaîne TV, playlist ni contenu
              intégré. L’activation par adresse MAC (<strong className="text-white">5 € / 12 mois</strong> ou{' '}
              <strong className="text-white">10 € à vie</strong>) concerne uniquement la licence logicielle du lecteur et
              reste distincte des formules d’abonnement IPTV 12 mois (<strong className="text-white">39,99 € à 59,99 €</strong>).
            </p>
          </div>

          <nav aria-label="Rubriques du Centre d'aide" className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {QUICK_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="rounded-lg bg-[#0b0b0b] border border-neutral-800 hover:border-[#e50914] px-3 py-2.5 flex items-center gap-2 text-xs font-semibold text-neutral-200 hover:text-white transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-[#e50914] shrink-0" aria-hidden="true" />
                  <span className="truncate">{sec.label}</span>
                </a>
              );
            })}
          </nav>
        </header>

        {/* 1. Installation de IBO Player Pro */}
        <section id="installation" aria-labelledby="help-installation" className="space-y-5 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-900 pb-4">
            <div className="space-y-1.5 max-w-2xl">
              <h2 id="help-installation" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                <Download className="w-5 h-5 text-[#e50914] shrink-0" aria-hidden="true" />
                <span>1. Installation de IBO Player Pro</span>
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Téléchargez l’application depuis la boutique officielle de votre téléviseur ou boîtier. Chaque première
                installation inclut <strong className="text-white">7 jours d’essai gratuit</strong> pour tester
                l’interface avant toute activation de licence.
              </p>
            </div>
            <a
              href="/#telechargement"
              onClick={(e) => handleInternalLink(e, '/', '#telechargement')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0c0c0c] border border-neutral-800 hover:border-[#e50914] text-xs font-semibold text-white whitespace-nowrap transition-colors shrink-0"
            >
              <span>Voir les stores officiels</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#e50914]" aria-hidden="true" />
            </a>
          </div>
          {renderGuideList(INSTALLATION_GUIDES)}
        </section>

        {/* 2. Activation et configuration */}
        <section id="activation" aria-labelledby="help-activation" className="space-y-5 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-900 pb-4">
            <div className="space-y-1.5 max-w-2xl">
              <h2 id="help-activation" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                <KeyRound className="w-5 h-5 text-[#e50914] shrink-0" aria-hidden="true" />
                <span>2. Activation et configuration</span>
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                La licence d’IBO Player Pro est liée à l’adresse MAC unique d’un appareil :{' '}
                <strong className="text-white">5 € pour 12 mois</strong> ou{' '}
                <strong className="text-white">10 € à vie</strong> (hors abonnement IPTV). Après validation, fermez puis
                relancez l’application pour actualiser votre licence.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href="/activation"
                onClick={(e) => handleInternalLink(e, '/activation')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg btn-red-gradient text-xs font-semibold text-white whitespace-nowrap"
              >
                <span>Activer une adresse MAC</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="/livraison-activation"
                onClick={(e) => handleInternalLink(e, '/livraison-activation')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0c0c0c] border border-neutral-800 hover:border-[#e50914] text-xs font-semibold text-white whitespace-nowrap transition-colors"
              >
                <span>Délais d’activation</span>
              </a>
            </div>
          </div>
          {renderGuideList(ACTIVATION_GUIDES)}
        </section>

        {/* 3. Ajouter et configurer une playlist */}
        <section id="playlist" aria-labelledby="help-playlist" className="space-y-5 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-900 pb-4">
            <div className="space-y-1.5 max-w-2xl">
              <h2 id="help-playlist" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                <ListVideo className="w-5 h-5 text-[#e50914] shrink-0" aria-hidden="true" />
                <span>3. Ajouter et configurer une playlist</span>
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                IBO Player Pro lit vos propres listes aux formats <strong className="text-white">M3U</strong>,{' '}
                <strong className="text-white">M3U Plus</strong> ou <strong className="text-white">Xtream Codes</strong>{' '}
                ainsi que les guides TV (<strong className="text-white">EPG XMLTV</strong>). L’ajout et la mise à jour
                s’effectuent à distance grâce à votre adresse MAC et à votre clé Device Key.
              </p>
            </div>
            <a
              href="/#tarifs"
              onClick={(e) => handleInternalLink(e, '/', '#tarifs')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0c0c0c] border border-neutral-800 hover:border-[#e50914] text-xs font-semibold text-white whitespace-nowrap transition-colors shrink-0"
            >
              <span>Voir les formules 12 mois</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#e50914]" aria-hidden="true" />
            </a>
          </div>
          {renderGuideList(PLAYLIST_GUIDES)}
        </section>

        {/* 4. Compatibilité avec les appareils */}
        <section id="compatibilite" aria-labelledby="help-compatibilite" className="space-y-5 scroll-mt-24">
          <div className="space-y-1.5 border-b border-neutral-900 pb-4 max-w-3xl">
            <h2 id="help-compatibilite" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <Monitor className="w-5 h-5 text-[#e50914] shrink-0" aria-hidden="true" />
              <span>4. Compatibilité avec les appareils</span>
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Le lecteur fonctionne sur la majorité des téléviseurs connectés, boîtiers multimédias, mobiles et
              ordinateurs. Chaque appareil possède sa propre adresse MAC et dispose de son propre essai de 7 jours.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMPATIBILITY_PLATFORMS.map((plat) => (
              <div key={plat.title} className="rounded-xl bg-[#0b0b0b] border border-neutral-800/90 p-4 space-y-1.5">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Tv className="w-4 h-4 text-[#e50914] shrink-0" aria-hidden="true" />
                  <span>{plat.title}</span>
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{plat.detail}</p>
              </div>
            ))}
          </div>

          {renderGuideList(COMPATIBILITY_GUIDES)}
        </section>

        {/* 5. Résolution des problèmes fréquents */}
        <section id="depannage" aria-labelledby="help-depannage" className="space-y-5 scroll-mt-24">
          <div className="space-y-1.5 border-b border-neutral-900 pb-4 max-w-3xl">
            <h2 id="help-depannage" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <Wrench className="w-5 h-5 text-[#e50914] shrink-0" aria-hidden="true" />
              <span>5. Résolution des problèmes fréquents</span>
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Avant de réinstaller l’application, effectuez ces quatre vérifications rapides pour identifier s’il s’agit
              d’une licence expirée, d’une erreur de playlist ou d’un souci réseau :
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TROUBLESHOOTING_CHECKS.map((chk) => (
              <div key={chk.title} className="rounded-xl bg-[#0c0c0c] border border-neutral-800 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-white">{chk.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">{chk.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {renderGuideList(TROUBLESHOOTING_GUIDES)}
        </section>

        {/* 6. Questions fréquentes */}
        <section id="faq" aria-label="6. Questions fréquentes" className="space-y-6 scroll-mt-24 pt-2">
          <FaqAccordion title="6. Questions fréquentes" items={HELP_CENTER_FAQS} />

          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-300">
                Guides comparatifs &amp; FAQ détaillées associés
              </h3>
              <a
                href="/#faq"
                onClick={(e) => handleInternalLink(e, '/', '#faq')}
                className="text-xs font-semibold text-[#ff2b35] hover:underline"
              >
                Voir la FAQ abonnements sur l’accueil →
              </a>
            </div>
            {renderGuideList(FAQ_RELATED_GUIDES)}
          </div>
        </section>

        {/* 7. Contacter le support */}
        <section
          id="support"
          aria-labelledby="help-support"
          className="rounded-2xl bg-[#0c0c0c] border border-neutral-800 p-6 sm:p-8 space-y-6 scroll-mt-24"
        >
          <div className="space-y-2 max-w-2xl">
            <h2 id="help-support" className="text-xl sm:text-2xl font-bold text-white">
              7. Contacter le support
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Vous avez encore une question sur votre adresse MAC, votre configuration Smart TV ou nos formules ? Notre
              équipe francophone est disponible <strong className="text-white">7j/7</strong> pour vous accompagner.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 border-t border-neutral-800/80">
            <div className="flex items-start gap-3 pt-3">
              <Mail className="w-5 h-5 text-[#e50914] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">E-mail officiel</p>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-sm font-medium text-white hover:text-[#ff2b35] transition-colors break-all"
                >
                  {SUPPORT_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3">
              <Clock className="w-5 h-5 text-[#e50914] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Disponibilité</p>
                <p className="text-sm text-neutral-200">Support 7j/7 par WhatsApp, e-mail et formulaire</p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contacter le support sur WhatsApp (nouvel onglet)"
                title="Contacter sur WhatsApp"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#112519] border border-[#25D366]/50 hover:border-[#25D366] text-[#25D366] shrink-0 transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Messagerie directe</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-white hover:text-[#25D366] transition-colors"
                >
                  Assistance WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/contact"
              onClick={(e) => handleInternalLink(e, '/contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg btn-red-gradient text-white text-sm font-semibold"
            >
              <span>Ouvrir le formulaire de contact</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/blog"
              onClick={(e) => handleInternalLink(e, '/blog')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-black border border-neutral-800 hover:border-[#e50914] text-sm font-semibold text-white transition-colors"
            >
              <span>Consulter les 30 guides</span>
            </a>
            <a
              href="/a-propos"
              onClick={(e) => handleInternalLink(e, '/a-propos')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-black border border-neutral-800 hover:border-[#e50914] text-sm font-semibold text-white transition-colors"
            >
              <span>À propos d’IBO Player Pro</span>
            </a>
          </div>

          <SocialLinkStrip />
        </section>
      </div>
    </div>
  );
}
