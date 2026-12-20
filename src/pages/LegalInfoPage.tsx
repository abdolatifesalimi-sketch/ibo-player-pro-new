import React from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Globe,
  HelpCircle,
  Home,
  Mail,
  ShieldCheck,
  Tv,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/BrandAssets';
import { AboutSocialCards, SocialLinkStrip } from '../components/SocialLinks';
import { SUPPORT_EMAIL, WHATSAPP_URL } from '../data/contact';

export type LegalSlug = 'a-propos' | 'confidentialite' | 'livraison-activation' | 'conditions';

interface LegalContent {
  title: string;
  intro: string;
  sections: { heading: string; text: string }[];
}

const OFFICIAL_WEBSITE_URL = 'https://iboplayerpro.store';

const LEGAL_CONTENT: Record<Exclude<LegalSlug, 'a-propos'>, LegalContent> = {
  confidentialite: {
    title: 'Politique de Confidentialité',
    intro:
      'La protection de vos informations personnelles est une priorité sur iboplayerpro.store. Seules les données strictement nécessaires au traitement de votre activation ou support sont collectées.',
    sections: [
      {
        heading: 'Données collectées',
        text: 'Adresse e-mail de contact, adresse MAC de l’appareil à activer et éventuelles remarques transmises volontairement via nos formulaires.',
      },
      {
        heading: 'Sécurité et conservation',
        text: 'Les échanges sont protégés par chiffrement SSL. Vos données ne sont jamais revendues ni cédées à des tiers commerciaux.',
      },
    ],
  },
  'livraison-activation': {
    title: 'Livraison et Activation',
    intro:
      'Tous nos services (licences d’activation IBO Player Pro et abonnements 12 mois) sont 100 % numériques et délivrés sans frais de port.',
    sections: [
      {
        heading: 'Délais de traitement',
        text: 'Après confirmation, l’activation sur adresse MAC et l’envoi des identifiants par e-mail interviennent généralement en quelques minutes.',
      },
      {
        heading: 'Vérification après activation',
        text: 'Il suffit de fermer puis relancer IBO Player Pro sur votre téléviseur pour que la licence ou le portail s’actualise automatiquement.',
      },
    ],
  },
  conditions: {
    title: 'Conditions Générales de Vente',
    intro:
      'Les présentes conditions régissent les services d’activation et d’assistance proposés sur iboplayerpro.store.',
    sections: [
      {
        heading: 'Objet du service',
        text: 'L’activation IBO Player Pro concerne exclusivement la licence du lecteur multimédia associée à une adresse MAC précise. Les packs 12 mois incluent les accès correspondants.',
      },
      {
        heading: 'Exactitude de l’adresse MAC',
        text: 'L’utilisateur est invité à vérifier avec attention l’adresse MAC saisie avant validation, la licence étant associée à l’identifiant matériel indiqué.',
      },
    ],
  },
};

function AboutPageContent({ onNavigate }: { onNavigate: (path: string, hash?: string) => void }) {
  const handleInternalLink = (e: React.MouseEvent, path: string, hash?: string) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <div className="max-w-[980px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-10">
      {/* Header / Brand Introduction */}
      <header className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#ff2b35]">
          Identité &amp; Transparence — iboplayerpro.store
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          À propos d’IBO Player Pro
        </h1>
        <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-3xl">
          <strong className="text-white">IBO Player Pro</strong> (<span className="text-neutral-200">iboplayerpro.store</span>)
          est une plateforme francophone dédiée à l’accompagnement technique, à l’activation de licence par adresse MAC
          et à la mise en place de solutions compatibles pour la lecture multimédia en Full HD et 4K sur téléviseurs
          connectés, boîtiers multimédias et appareils mobiles.
        </p>
        <p className="text-sm text-neutral-400 leading-relaxed max-w-3xl">
          Notre priorité est de fournir une information claire sur le rôle exact du lecteur applicatif, ses modalités
          d’activation et nos services distincts, avec une documentation détaillée en français et une assistance
          disponible 7j/7.
        </p>
      </header>

      {/* Player Clarification & Copyright Transparency */}
      <section
        aria-labelledby="about-player-role"
        className="rounded-xl bg-[#0c0c0c] border border-neutral-800 p-6 sm:p-7 space-y-4"
      >
        <div className="flex items-start gap-3">
          <Tv className="w-5 h-5 text-[#e50914] shrink-0 mt-1" aria-hidden="true" />
          <div className="space-y-2">
            <h2 id="about-player-role" className="text-xl font-bold text-white">
              Un lecteur multimédia sans chaînes ni contenus intégrés
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed">
              L’application <strong className="text-white">IBO Player Pro</strong> est exclusivement un{' '}
              <strong className="text-white">lecteur multimédia</strong> conçu pour lire des flux et playlists au format
              M3U, M3U Plus ou API Xtream Codes sur Smart TV (Samsung Tizen, LG webOS), Android TV, Google TV, Amazon
              Fire TV, Apple TV / iOS, Roku TV et PC Windows.
            </p>
            <p className="text-sm text-neutral-300 leading-relaxed">
              À son installation depuis les boutiques officielles, l’application est entièrement vide :{' '}
              <strong className="text-white">
                IBO Player Pro ne fournit, n’héberge et ne diffuse par lui-même aucune chaîne de télévision, aucun film,
                aucune série ni aucun contenu audiovisuel protégé par le droit d’auteur
              </strong>
              . Chaque utilisateur configure ses propres listes ou identifiants et demeure responsable des sources qu’il
              importe dans le lecteur.
            </p>
          </div>
        </div>
      </section>

      {/* Distinction: Application vs Activation vs Subscription */}
      <section aria-labelledby="about-distinction" className="space-y-4">
        <div className="space-y-1.5">
          <h2 id="about-distinction" className="text-xl sm:text-2xl font-bold text-white">
            Distinction claire entre lecteur, activation et abonnements
          </h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Afin d’éviter toute confusion lors de l’équipement de votre écran, voici le périmètre exact de chaque
            composante présentée sur notre site :
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article className="rounded-xl bg-[#0c0c0c] border border-neutral-800 p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#ff2b35]">1. Application</p>
              <h3 className="text-base font-bold text-white">Lecteur IBO Player Pro</h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Logiciel de lecture téléchargeable sur les boutiques officielles avec{' '}
                <strong className="text-white">7 jours d’essai gratuit</strong> pour vérifier la compatibilité réseau et
                l’ergonomie sur votre appareil. Aucune playlist incluse.
              </p>
            </div>
            <a
              href="/#telechargement"
              onClick={(e) => handleInternalLink(e, '/', '#telechargement')}
              className="text-xs font-semibold text-[#ff2b35] hover:underline inline-flex items-center gap-1"
            >
              Voir les plateformes compatibles →
            </a>
          </article>

          <article className="rounded-xl bg-[#0c0c0c] border border-neutral-800 p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#ff2b35]">2. Licence logicielle</p>
              <h3 className="text-base font-bold text-white">Activation par adresse MAC</h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Débloque uniquement la licence du lecteur liée à l’adresse MAC de votre appareil (
                <strong className="text-white">5 € pour 12 mois</strong> ou{' '}
                <strong className="text-white">10 € à vie</strong>). L’activation MAC ne comprend aucun abonnement de
                contenus.
              </p>
            </div>
            <a
              href="/activation"
              onClick={(e) => handleInternalLink(e, '/activation')}
              className="text-xs font-semibold text-[#ff2b35] hover:underline inline-flex items-center gap-1"
            >
              Accéder à l’activation MAC →
            </a>
          </article>

          <article className="rounded-xl bg-[#0c0c0c] border border-neutral-800 p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#ff2b35]">3. Service distinct</p>
              <h3 className="text-base font-bold text-white">Abonnements IPTV 12 mois</h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Les formules 12 mois proposées séparément (<strong className="text-white">Basic à 39,99 €</strong>,{' '}
                <strong className="text-white">Premium à 49,99 €</strong> et{' '}
                <strong className="text-white">VIP à 59,99 €</strong>) fournissent des accès M3U et Xtream Codes
                compatibles avec IBO Player Pro.
              </p>
            </div>
            <a
              href="/#tarifs"
              onClick={(e) => handleInternalLink(e, '/', '#tarifs')}
              className="text-xs font-semibold text-[#ff2b35] hover:underline inline-flex items-center gap-1"
            >
              Comparer les formules 12 mois →
            </a>
          </article>
        </div>
      </section>

      {/* Official Brand Channels & Verified Links */}
      <section
        aria-labelledby="about-official-presence"
        className="rounded-xl bg-[#0c0c0c] border border-neutral-800 p-6 sm:p-7 space-y-5"
      >
        <div className="space-y-1.5">
          <h2 id="about-official-presence" className="text-xl font-bold text-white flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#e50914] shrink-0" aria-hidden="true" />
            <span>Site officiel et réseaux sociaux vérifiés</span>
          </h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Retrouvez l’ensemble de nos ressources officielles et publications de la marque{' '}
            <strong className="text-white">IBO Player Pro</strong> uniquement via ces liens vérifiés :
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <a
            href={OFFICIAL_WEBSITE_URL}
            onClick={(e) => handleInternalLink(e, '/')}
            className="group flex items-center justify-between gap-3 rounded-lg bg-[#080809] border border-neutral-800/85 px-3.5 py-3 hover:bg-[#121215] hover:border-[#e50914]/55 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e50914]"
          >
            <span className="flex items-center gap-3 min-w-0">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#e50914]/12 border border-[#e50914]/25 text-[#ff2b35] shrink-0 transition-colors duration-150 group-hover:bg-[#e50914]/20">
                <Globe className="w-[18px] h-[18px]" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-white leading-tight truncate">
                  Site officiel
                </span>
                <span className="block text-xs text-neutral-400 leading-tight mt-0.5 truncate">
                  iboplayerpro.store
                </span>
              </span>
            </span>
            <ChevronRight
              className="w-3.5 h-3.5 text-neutral-500 shrink-0 transition-colors duration-150 group-hover:text-neutral-200"
              aria-hidden="true"
            />
          </a>
          <AboutSocialCards />
        </div>
      </section>

      {/* Customer Support & Technical Assistance Section */}
      <section
        aria-labelledby="about-support"
        className="rounded-xl bg-[#0c0c0c] border border-neutral-800 p-6 sm:p-7 space-y-6"
      >
        <div className="space-y-1.5">
          <h2 id="about-support" className="text-xl font-bold text-white">
            Support client et accompagnement technique 7j/7
          </h2>
          <p className="text-sm text-neutral-300 leading-relaxed">
            Notre équipe francophone rédige des guides pratiques détaillés et accompagne les utilisateurs avant et après
            activation pour garantir une mise en service fluide sur chaque écran compatible.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-neutral-300">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" aria-hidden="true" />
            <span>Vérification de l’adresse MAC et suivi d’activation 12 mois ou à vie</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" aria-hidden="true" />
            <span>Aide à l’importation des playlists M3U / Xtream Codes et du guide EPG</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" aria-hidden="true" />
            <span>Conseils réseau (Ethernet RJ45, Wi-Fi 5 GHz) sur Smart TV et boîtiers</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" aria-hidden="true" />
            <span>Documentation complète en français accessible gratuitement sur notre blog</span>
          </li>
        </ul>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-neutral-800/80">
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-[#e50914] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">E-mail support</p>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-sm font-medium text-white hover:text-[#ff2b35] transition-colors break-all"
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#e50914] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Disponibilité</p>
              <p className="text-sm text-neutral-200">Assistance 7j/7 par e-mail, WhatsApp et formulaire</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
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

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <a
            href="/contact"
            onClick={(e) => handleInternalLink(e, '/contact')}
            className="inline-block btn-red-gradient text-white text-sm font-semibold px-5 py-2.5 rounded-lg"
          >
            Contacter le support
          </a>
          <a
            href="/blog"
            onClick={(e) => handleInternalLink(e, '/blog')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-black border border-neutral-800 hover:border-[#e50914] text-sm font-semibold text-white transition-colors"
          >
            <HelpCircle className="w-4 h-4 text-[#e50914] shrink-0" aria-hidden="true" />
            <span>Consulter les 30 guides</span>
          </a>
        </div>

        <SocialLinkStrip label="Suivre IBO Player Pro" />
      </section>

      {/* Useful Internal Legal & Service Links */}
      <nav aria-label="Pages d'information utiles" className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-400 border-t border-neutral-900">
        <a
          href="/livraison-activation"
          onClick={(e) => handleInternalLink(e, '/livraison-activation')}
          className="hover:text-white transition-colors"
        >
          Livraison et Activation
        </a>
        <a
          href="/confidentialite"
          onClick={(e) => handleInternalLink(e, '/confidentialite')}
          className="hover:text-white transition-colors"
        >
          Politique de Confidentialité
        </a>
        <a
          href="/conditions"
          onClick={(e) => handleInternalLink(e, '/conditions')}
          className="hover:text-white transition-colors"
        >
          Conditions Générales de Vente
        </a>
        <a
          href="/#faq"
          onClick={(e) => handleInternalLink(e, '/', '#faq')}
          className="hover:text-white transition-colors"
        >
          Foire aux questions (FAQ)
        </a>
      </nav>
    </div>
  );
}

export function LegalInfoPage({
  slug,
  onNavigate,
}: {
  slug: LegalSlug;
  onNavigate: (path: string, hash?: string) => void;
}) {
  const breadcrumbLabel = slug === 'a-propos' ? 'À propos d’IBO Player Pro' : LEGAL_CONTENT[slug].title;

  return (
    <div className="bg-black text-white min-h-[65vh]">
      <div className="border-b border-neutral-900 bg-[#050505]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs sm:text-[13px] text-neutral-400">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Accueil</span>
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
            <span aria-current="page" className="text-[#ff2b35] font-semibold">
              {breadcrumbLabel}
            </span>
          </nav>
        </div>
      </div>

      {slug === 'a-propos' ? (
        <AboutPageContent onNavigate={onNavigate} />
      ) : (
        <div className="max-w-[860px] mx-auto px-4 sm:px-6 py-14 space-y-8">
          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold text-white">{LEGAL_CONTENT[slug].title}</h1>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">{LEGAL_CONTENT[slug].intro}</p>
          </div>

          <div className="space-y-6">
            {LEGAL_CONTENT[slug].sections.map((sec) => (
              <section key={sec.heading} className="rounded-xl bg-[#0c0c0c] border border-neutral-800 p-6 space-y-2">
                <h2 className="text-lg font-bold text-white">{sec.heading}</h2>
                <p className="text-sm text-neutral-300 leading-relaxed">{sec.text}</p>
              </section>
            ))}
          </div>

          <div className="pt-2">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-block btn-red-gradient text-white text-sm font-semibold px-5 py-2.5 rounded-lg"
            >
              Contacter le support
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
