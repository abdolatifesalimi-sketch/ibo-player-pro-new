import React, { useState } from 'react';
import { X, CheckCircle2, Tv, ShieldCheck } from 'lucide-react';
import { PricingPlan } from '../data/plans';
import { buildWhatsAppMessageUrl, openWhatsAppUrl } from '../data/contact';

interface OrderModalProps {
  plan: PricingPlan | null;
  onClose: () => void;
  onGoToActivation: () => void;
}

const MAC_REGEX = /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/;

export function OrderModal({ plan, onClose, onGoToActivation }: OrderModalProps) {
  const [email, setEmail] = useState('');
  const [mac, setMac] = useState('');
  const [device, setDevice] = useState('Samsung Smart TV (Tizen OS)');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{
    ref: string;
    email: string;
    device: string;
    mac: string;
    whatsappUrl: string;
  } | null>(null);

  if (!plan) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    const trimmedMac = mac.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Veuillez saisir une adresse e-mail valide pour recevoir vos accès.');
      return;
    }
    if (trimmedMac && !MAC_REGEX.test(trimmedMac)) {
      setError('Format d’adresse MAC invalide. Exemple attendu : aa:bb:cc:00:00:00');
      return;
    }

    const ref = `IBO-${Math.floor(100000 + Math.random() * 900000)}`;
    const normalizedMac = trimmedMac.toLowerCase();
    const messageLines = [
      'Bonjour, je souhaite commander un abonnement IBO Player Pro :',
      '',
      `Référence : ${ref}`,
      `Formule : ${plan.name} (${plan.price})`,
      `E-mail : ${trimmedEmail}`,
      `Appareil : ${device}`,
      ...(normalizedMac ? [`Adresse MAC : ${normalizedMac}`] : []),
    ];
    const whatsappUrl = buildWhatsAppMessageUrl(messageLines.join('\n'));
    setSubmitted({ ref, email: trimmedEmail, device, mac: normalizedMac, whatsappUrl });
    openWhatsAppUrl(whatsappUrl);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#111111] border border-neutral-800 p-6 sm:p-8 relative shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la fenêtre"
          className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="text-center space-y-4 py-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 id="order-modal-title" className="text-2xl font-bold text-white">
              Demande prête
            </h3>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Votre sélection <strong className="text-white">{plan.name}</strong> ({plan.price}) a bien été préparée
              sous la référence <span className="tabular-nums text-white">{submitted.ref}</span> ({submitted.device}
              {submitted.mac ? `, MAC ${submitted.mac}` : ''}) pour{' '}
              <strong className="text-white">{submitted.email}</strong>.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={submitted.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors"
              >
                Finaliser la commande
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToActivation();
                }}
                className="px-5 py-2.5 rounded-lg btn-red-gradient text-white font-semibold text-sm cursor-pointer"
              >
                Activer une adresse MAC
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="pr-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#ff2b35]">{plan.kicker}</p>
              <h3 id="order-modal-title" className="text-2xl font-bold text-white mt-1">
                {plan.name} — <span className="tabular-nums">{plan.price}</span>
              </h3>
              <p className="text-sm text-neutral-400 mt-1">{plan.subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="order-email" className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Adresse e-mail de réception *
                </label>
                <input
                  id="order-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@exemple.com"
                  className="w-full rounded-lg bg-[#1a1a1a] border border-neutral-800 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#e50914] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="order-device" className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Appareil principal
                </label>
                <select
                  id="order-device"
                  value={device}
                  onChange={(e) => setDevice(e.target.value)}
                  className="w-full rounded-lg bg-[#1a1a1a] border border-neutral-800 px-3.5 py-2.5 text-sm text-white focus:border-[#e50914] focus:outline-none"
                >
                  <option>Samsung Smart TV (Tizen OS)</option>
                  <option>LG Smart TV (webOS)</option>
                  <option>Android TV / Google TV / Box</option>
                  <option>Amazon Fire TV Stick</option>
                  <option>Apple TV / iPhone / iPad</option>
                  <option>PC Windows / Mac</option>
                </select>
              </div>

              <div>
                <label htmlFor="order-mac" className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Adresse MAC IBO Player Pro (facultatif)
                </label>
                <input
                  id="order-mac"
                  type="text"
                  value={mac}
                  onChange={(e) => setMac(e.target.value)}
                  placeholder="aa:bb:cc:00:00:00"
                  className="w-full rounded-lg bg-[#1a1a1a] border border-neutral-800 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 tabular-nums tracking-wide focus:border-[#e50914] focus:outline-none"
                />
              </div>

              {error && <p className="text-xs text-red-400 bg-red-950/40 border border-red-900/50 rounded-lg px-3 py-2">{error}</p>}

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-white text-black font-bold text-sm hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                Confirmer la formule ({plan.price})
              </button>

              <div className="flex items-center justify-between text-xs text-neutral-400 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#e50914]" />
                  Traitement rapide et sécurisé
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Tv className="w-3.5 h-3.5 text-[#e50914]" />
                  Support 7j/7 inclus
                </span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

interface DownloadGuideModalProps {
  platformId: string | null;
  onClose: () => void;
  onGoToBlogArticle: (slug: string) => void;
}

const PLATFORM_GUIDES: Record<string, { title: string; steps: string[]; slug: string }> = {
  'google-play': {
    title: 'Télécharger sur Google Play (Android TV & Mobile)',
    steps: [
      'Ouvrez le Google Play Store sur votre téléviseur Android TV, Google TV ou smartphone.',
      'Recherchez « IBO Player Pro » puis sélectionnez Installer.',
      'Ouvrez l’application pour relever votre adresse MAC et votre Device Key.',
    ],
    slug: 'ibo-player-pro-apk-android-tv-installation',
  },
  'app-store': {
    title: 'Télécharger sur App Store (Apple TV & iOS)',
    steps: [
      'Accédez à l’App Store depuis votre Apple TV 4K, iPhone ou iPad.',
      'Recherchez « IBO Player Pro » et lancez le téléchargement gratuit.',
      'Notez votre Device ID au premier lancement pour activer l’application.',
    ],
    slug: 'ibo-pro-smart-player-compatibilite-fonctionnement',
  },
  'samsung-tv': {
    title: 'Installer sur Samsung Smart TV (Tizen OS)',
    steps: [
      'Appuyez sur la touche Home de votre télécommande Samsung.',
      'Ouvrez le menu Apps et recherchez « IBO Player Pro ».',
      'Installez l’application et redémarrez si besoin pour obtenir votre adresse MAC.',
    ],
    slug: 'comment-telecharger-ibo-player-pro-smart-tv',
  },
  'lg-tv': {
    title: 'Installer sur LG Smart TV (webOS)',
    steps: [
      'Ouvrez le LG Content Store depuis la barre d’accueil webOS.',
      'Tapez « IBO Player Pro » dans la barre de recherche.',
      'Validez l’installation et lancez le lecteur pour afficher votre identifiant appareil.',
    ],
    slug: 'telecharger-ibo-player-pro-pour-smart-tv',
  },
  'roku-tv': {
    title: 'Configuration pour boîtiers et écrans compatibles',
    steps: [
      'Vérifiez la disponibilité du lecteur multimédia dans la boutique de votre appareil.',
      'Consultez notre guide complet sur les appareils pris en charge.',
    ],
    slug: 'ibo-player-pro-pour-smart-tv-compatibilite',
  },
  'windows-store': {
    title: 'Télécharger sur Windows Store (PC Windows 10 / 11)',
    steps: [
      'Ouvrez le Microsoft Store depuis le menu Démarrer de Windows.',
      'Recherchez « IBO Player Pro » et cliquez sur Obtenir.',
      'Connectez votre playlist M3U ou Xtream Codes dès le premier lancement.',
    ],
    slug: 'application-ibo-player-pro-tout-savoir',
  },
};

export function DownloadGuideModal({ platformId, onClose, onGoToBlogArticle }: DownloadGuideModalProps) {
  if (!platformId) return null;
  const guide = PLATFORM_GUIDES[platformId] ?? PLATFORM_GUIDES['google-play'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#111111] border border-neutral-800 p-6 relative shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <h3 id="download-modal-title" className="text-xl font-bold text-white pr-8">
          {guide.title}
        </h3>
        <ol className="mt-4 space-y-3 text-sm text-neutral-300 list-decimal pl-5">
          {guide.steps.map((step, idx) => (
            <li key={idx} className="leading-relaxed">
              {step}
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToBlogArticle(guide.slug);
            }}
            className="btn-red-gradient text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
          >
            Voir le tutoriel détaillé
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white text-sm font-medium px-4 py-2.5 rounded-lg cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
