import React from 'react';
import {
  Tv,
  ShieldCheck,
  KeyRound,
  FileCode2,
  ListVideo,
  Wifi,
  Cable,
  RefreshCw,
  ArrowRight,
  AlertTriangle,
  Smartphone,
  Laptop,
  Monitor,
  Layers,
  Clock,
  CheckCircle2,
  XCircle,
  Globe,
  Lock,
  Radio,
} from 'lucide-react';
import { ArticleDiagramKind } from '../data/articleTypes';

interface ArticleDiagramProps {
  kind: ArticleDiagramKind;
  title: string;
}

function DiagramFrame({
  badge,
  heading,
  ariaLabel,
  children,
}: {
  badge: string;
  heading: string;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className="relative w-full md:aspect-video rounded-xl border border-neutral-800 bg-[#0b0b0b] p-4 sm:p-6 flex flex-col justify-between overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 15%, rgba(229,9,20,0.28), transparent 45%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 36px 36px, 36px 36px',
        }}
      />
      <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-neutral-800/90">
        <span className="text-[11px] uppercase tracking-wider font-bold text-[#e50914]">{badge}</span>
        <span className="text-xs sm:text-sm font-semibold text-white text-right">{heading}</span>
      </div>
      <div className="relative z-10 my-auto py-3">{children}</div>
      <div className="relative z-10 pt-2 border-t border-neutral-800/70 flex items-center justify-between text-[11px] text-neutral-400">
        <span>IBO Player Pro · Schéma technique</span>
        <span>Lecteur neutre sans contenu intégré</span>
      </div>
    </div>
  );
}

export function ArticleDiagram({ kind, title }: ArticleDiagramProps) {
  switch (kind) {
    case 'four-pillars':
      return (
        <DiagramFrame badge="Architecture" heading="4 couches indépendantes à distinguer" ariaLabel={title}>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            {[
              { icon: Tv, step: '1. Lecteur', desc: 'Application vide sur store · Essai 7 j gratuits', accent: false },
              { icon: KeyRound, step: '2. Licence MAC', desc: 'Déblocage matériel · 5 € (12 m) ou 10 € (à vie)', accent: true },
              { icon: FileCode2, step: '3. Playlist', desc: 'Lien M3U / M3U Plus ou API Xtream Codes', accent: false },
              { icon: Radio, step: '4. Source / Offre', desc: 'Chaînes Live, VOD & EPG fournis séparément', accent: false },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className={`rounded-lg border p-3.5 flex flex-col gap-2 ${
                    item.accent ? 'border-[#e50914]/70 bg-[#180708]' : 'border-neutral-800 bg-[#121212]'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${item.accent ? 'text-[#e50914]' : 'text-neutral-300'}`} />
                  <div className="text-sm font-bold text-white">{item.step}</div>
                  <div className="text-xs text-neutral-300 leading-relaxed">{item.desc}</div>
                </div>
              );
            })}
          </div>
        </DiagramFrame>
      );

    case 'mac-hex-anatomy':
      return (
        <DiagramFrame badge="Identifiants" heading="Syntaxe hexadécimale MAC et Device Key" ariaLabel={title}>
          <div className="space-y-4">
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs text-neutral-400 uppercase font-semibold">Adresse MAC (Device ID) · 6 paires</div>
                <div className="mt-1 tabular-nums text-lg sm:text-2xl font-bold tracking-wider text-white">
                  <span className="text-[#e50914]">a1</span>:<span className="text-white">b2</span>:
                  <span className="text-[#e50914]">c3</span>:<span className="text-white">04</span>:
                  <span className="text-[#e50914]">d5</span>:<span className="text-white">e6</span>
                </div>
              </div>
              <div className="rounded-md bg-[#1a0809] border border-red-900/50 px-3 py-2 text-xs text-neutral-200">
                Caractères autorisés uniquement : 0–9 et a–f
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="rounded-lg border border-neutral-800 bg-[#111] p-3 text-neutral-300">
                <span className="font-bold text-[#e50914] block mb-1">0 vs O</span>
                Toujours le chiffre zéro (0), jamais la lettre O.
              </div>
              <div className="rounded-lg border border-neutral-800 bg-[#111] p-3 text-neutral-300">
                <span className="font-bold text-[#e50914] block mb-1">1 vs I / L</span>
                Toujours le chiffre 1 (I et L n’existent pas en hexa).
              </div>
              <div className="rounded-lg border border-neutral-800 bg-[#111] p-3 text-neutral-300">
                <span className="font-bold text-[#e50914] block mb-1">Device Key</span>
                Clé privée réservée à l’ajout de playlists à distance.
              </div>
            </div>
          </div>
        </DiagramFrame>
      );

    case 'dual-mac-conflict':
      return (
        <DiagramFrame badge="Réseau TV" heading="Pourquoi changer de câble modifie l'adresse affichée" ariaLabel={title}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3.5 space-y-1.5">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <Wifi className="w-4 h-4 text-[#e50914]" /> Interface Wi-Fi
              </div>
              <div className="tabular-nums text-xs text-neutral-300">MAC A : 1a:2b:3c:4d:5e:01</div>
              <p className="text-xs text-neutral-400">Relevée si TV connectée sans fil lors de l’ouverture.</p>
            </div>
            <div className="rounded-lg border border-red-900/50 bg-[#160708] p-3.5 text-center space-y-1">
              <AlertTriangle className="w-5 h-5 text-[#e50914] mx-auto" />
              <div className="text-xs font-bold text-white">Deux puces = deux MAC</div>
              <p className="text-[11px] text-neutral-300">
                Fixez votre mode réseau définitif avant de valider la licence sur /activation.
              </p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3.5 space-y-1.5">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <Cable className="w-4 h-4 text-emerald-400" /> Port Ethernet RJ45
              </div>
              <div className="tabular-nums text-xs text-neutral-300">MAC B : 1a:2b:3c:4d:5e:02</div>
              <p className="text-xs text-neutral-400">Recommandée pour les flux 4K stables en salon.</p>
            </div>
          </div>
        </DiagramFrame>
      );

    case 'activation-vs-sub':
      return (
        <DiagramFrame badge="Comparatif Offres" heading="Licence logicielle MAC vs Abonnement IPTV 12 mois" ariaLabel={title}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">Activation Lecteur (MAC)</span>
                <span className="text-xs font-bold text-[#e50914]">5 € / 12 m · 10 € / vie</span>
              </div>
              <ul className="text-xs text-neutral-300 space-y-1">
                <li>• Débloque l’application après les 7 jours d’essai</li>
                <li>• Attachée à 1 adresse MAC d’appareil</li>
                <li>• Aucune chaîne TV ni VOD incluse</li>
              </ul>
            </div>
            <div className="rounded-lg border border-[#e50914]/70 bg-[#170809] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">Abonnement Contenus</span>
                <span className="text-xs font-bold text-white">39,99 € à 59,99 € / an</span>
              </div>
              <ul className="text-xs text-neutral-300 space-y-1">
                <li>• Basic (39,99 €), Premium (49,99 €), VIP (59,99 €)</li>
                <li>• Fournit chaînes Direct, Films, Séries, EPG</li>
                <li>• Identifiants M3U & Xtream compatibles IBO</li>
              </ul>
            </div>
          </div>
        </DiagramFrame>
      );

    case 'payment-ssl-workflow':
      return (
        <DiagramFrame badge="Transparence Paiement" heading="Circuit réel de validation et contrôles SSL" ariaLabel={title}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3.5 space-y-1.5">
              <Lock className="w-4 h-4 text-[#e50914]" />
              <div className="font-bold text-white">1. Formulaire HTTPS</div>
              <p className="text-neutral-300">Saisie MAC (aa:bb:cc:00:00:00), choix 12 mois ou à vie, création d’une référence dossier.</p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3.5 space-y-1.5">
              <ShieldCheck className="w-4 h-4 text-[#e50914]" />
              <div className="font-bold text-white">2. Confirmation Support</div>
              <p className="text-neutral-300">Pas de redirection auto PayPal sur /activation : confirmez le moyen actif avec le support 7j/7.</p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3.5 space-y-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <div className="font-bold text-white">3. Déblocage Serveur</div>
              <p className="text-neutral-300">Traitement sous 5 à 15 min puis redémarrage complet de l’app sur le téléviseur.</p>
            </div>
          </div>
        </DiagramFrame>
      );

    case 'store-paths':
      return (
        <DiagramFrame badge="Boutiques Officielles" heading="Chemin d'accès par système d'exploitation" ariaLabel={title}>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
            {[
              ['Samsung Tizen (2018+)', 'Home > Apps > Recherche « IBO Player Pro »'],
              ['LG webOS (4.0+)', 'Accueil > LG Content Store > Recherche'],
              ['Android / Google TV', 'Applications > Google Play Store'],
              ['Fire TV Stick / AOSP', 'Paramètres Dev > Downloader > APK vérifié'],
              ['Apple TV (tvOS 14+)', 'App Store tvOS > Téléchargement gratuit'],
              ['Windows 10 / 11', 'Microsoft Store > Obtenir IBO Player Pro'],
            ].map(([os, path]) => (
              <div key={os} className="rounded-lg border border-neutral-800 bg-[#121212] p-3">
                <div className="font-bold text-[#e50914] mb-1">{os}</div>
                <div className="text-neutral-300 leading-snug">{path}</div>
              </div>
            ))}
          </div>
        </DiagramFrame>
      );

    case 'legacy-tv-hdmi-bridge':
      return (
        <DiagramFrame badge="Mise à niveau HDMI" heading="Rendre compatible une TV ancienne ou sans store" ariaLabel={title}>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 text-xs">
            <div className="flex-1 rounded-lg border border-neutral-800 bg-[#121212] p-3.5">
              <div className="font-bold text-neutral-200 mb-1">TV avant 2018 / OS fermé</div>
              <p className="text-neutral-400">Boutique absente ou processeur trop lent pour les flux HD/4K récents.</p>
            </div>
            <ArrowRight className="w-5 h-5 text-[#e50914] mx-auto shrink-0 rotate-90 sm:rotate-0" />
            <div className="flex-1 rounded-lg border border-[#e50914]/70 bg-[#180708] p-3.5">
              <div className="font-bold text-white mb-1">Clé / Boîtier HDMI externe</div>
              <p className="text-neutral-200">Fire TV Stick 4K, Google TV ou Nvidia Shield alimenté sur prise murale.</p>
            </div>
            <ArrowRight className="w-5 h-5 text-[#e50914] mx-auto shrink-0 rotate-90 sm:rotate-0" />
            <div className="flex-1 rounded-lg border border-neutral-800 bg-[#121212] p-3.5">
              <div className="font-bold text-emerald-400 mb-1">IBO Player Pro fluide</div>
              <p className="text-neutral-300">Installation officielle, Wi-Fi 5 GHz / Ethernet et décodage matériel dédié.</p>
            </div>
          </div>
        </DiagramFrame>
      );

    case 'mobile-bandwidth-data':
      return (
        <DiagramFrame badge="Mobilité Android" heading="Adaptation débit 4G/5G vs Wi-Fi sur smartphone" ariaLabel={title}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3.5 space-y-1">
              <div className="font-bold text-white">Flux HD (720p)</div>
              <div className="text-[#e50914] font-semibold">~1 à 1,5 Go / heure</div>
              <p className="text-neutral-400">Idéal en déplacement 4G/5G pour préserver le forfait data.</p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3.5 space-y-1">
              <div className="font-bold text-white">Full HD (1080p)</div>
              <div className="text-[#e50914] font-semibold">~2 à 3,5 Go / heure</div>
              <p className="text-neutral-400">Excellent équilibre sur tablette en Wi-Fi domestique.</p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3.5 space-y-1">
              <div className="font-bold text-white">4K UHD (25+ Mb/s)</div>
              <div className="text-neutral-300 font-semibold">~7 à 12 Go / heure</div>
              <p className="text-neutral-400">Réservé aux grands écrans ou connexion Wi-Fi illimitée.</p>
            </div>
          </div>
        </DiagramFrame>
      );

    case 'fr-glossary-map':
      return (
        <DiagramFrame badge="Lexique Bilingue" heading="Correspondance rapide des menus anglais vers le français" ariaLabel={title}>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
            {[
              ['Live', 'Chaînes TV en direct'],
              ['Movies / Series', 'Films et séries VOD'],
              ['Reload Portal', 'Actualiser chaînes & EPG'],
              ['Change Playlist', 'Basculer entre listes'],
              ['Hide Categories', 'Masquer des groupes'],
              ['Account / Settings', 'Statut MAC & Réglages'],
            ].map(([en, fr]) => (
              <div key={en} className="rounded-lg border border-neutral-800 bg-[#121212] p-2.5 flex flex-col gap-0.5">
                <span className="font-bold text-[#e50914]">{en}</span>
                <span className="text-neutral-200">{fr}</span>
              </div>
            ))}
          </div>
        </DiagramFrame>
      );

    case 'xmltv-epg-anatomy':
      return (
        <DiagramFrame badge="Structure M3U Plus" heading="Anatomie d'une ligne #EXTINF et lien XMLTV" ariaLabel={title}>
          <div className="space-y-3 text-xs">
            <div className="rounded-lg border border-neutral-800 bg-[#080808] p-3 tabular-nums text-[11px] sm:text-xs text-neutral-300 overflow-x-auto">
              <div className="text-[#e50914]">#EXTM3U</div>
              <div>
                #EXTINF:-1 <span className="text-emerald-400">tvg-id=&quot;info-direct-1&quot;</span>{' '}
                <span className="text-amber-300">tvg-logo=&quot;https://exemple.net/logo.png&quot;</span>{' '}
                <span className="text-sky-300">group-title=&quot;Information&quot;</span>,Info Direct 1
              </div>
              <div className="text-neutral-400">https://exemple-flux.invalid/live/identifiant/101.m3u8</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="rounded border border-neutral-800 bg-[#121212] p-2.5 text-neutral-300">
                <span className="font-bold text-emerald-400">tvg-id :</span> relie la chaîne au guide horaire XMLTV.
              </div>
              <div className="rounded border border-neutral-800 bg-[#121212] p-2.5 text-neutral-300">
                <span className="font-bold text-amber-300">tvg-logo :</span> adresse d’icône affichée dans la grille.
              </div>
              <div className="rounded border border-neutral-800 bg-[#121212] p-2.5 text-neutral-300">
                <span className="font-bold text-sky-300">group-title :</span> crée le dossier dans Live / Hide Categories.
              </div>
            </div>
          </div>
        </DiagramFrame>
      );

    case 'reload-vs-change':
      return (
        <DiagramFrame badge="Arbre de Décision" heading="Reload Portal ou Change Playlist : quelle action lancer ?" ariaLabel={title}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3.5 space-y-2">
              <div className="flex items-center gap-2 font-bold text-white">
                <RefreshCw className="w-4 h-4 text-[#e50914]" /> Reload / Reload Portal
              </div>
              <p className="text-neutral-300">Même abonnement, nouveaux films/séries ou EPG pas à jour : rafraîchit l’index depuis le serveur actuel.</p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3.5 space-y-2">
              <div className="flex items-center gap-2 font-bold text-white">
                <Layers className="w-4 h-4 text-emerald-400" /> Change Playlist / Portail Web
              </div>
              <p className="text-neutral-300">Nouvelle URL, nouveaux codes Xtream ou seconde liste : bascule ou remplace sans perdre la licence MAC.</p>
            </div>
          </div>
        </DiagramFrame>
      );

    case 'error-triage-flow':
      return (
        <DiagramFrame badge="Diagnostic Rapide" heading="Isoler l'origine d'un blocage playlist en 3 axes" ariaLabel={title}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3 space-y-1">
              <div className="font-bold text-[#e50914]">Loading / 0 chaîne</div>
              <p className="text-neutral-300">Vérifier espaces parasites M3U, port/hôte Xtream, groupes masqués ou statut Account (Trial Expired).</p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3 space-y-1">
              <div className="font-bold text-[#e50914]">Écran noir + son</div>
              <p className="text-neutral-300">Incompatibilité codec vidéo : changer le lecteur interne (EXO / VLC / Native sur Android/Fire TV).</p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3 space-y-1">
              <div className="font-bold text-[#e50914]">Buffering / Erreur serveur</div>
              <p className="text-neutral-300">Tester câble RJ45 / Wi-Fi 5 GHz, DNS 1.1.1.1 ou 8.8.8.8, puis redémarrage électrique 30 s.</p>
            </div>
          </div>
        </DiagramFrame>
      );

    case 'tv-remote-ergonomics':
      return (
        <DiagramFrame badge="Ergonomie Salon" heading="Commandes clés à la télécommande (variables selon TV)" ariaLabel={title}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            {[
              ['Croix ← ↑ → ↓', 'Parcourir catégories, chaînes et fiches VOD'],
              ['OK (appui court)', 'Sélectionner la chaîne puis basculer en plein écran'],
              ['Menu / Couleur / Maintien OK', 'Ajouter ou retirer des Favoris selon votre modèle TV'],
              ['EXIT (Menu principal)', 'Quitter proprement et libérer la mémoire système'],
            ].map(([key, action]) => (
              <div key={key} className="rounded-lg border border-neutral-800 bg-[#121212] p-3">
                <div className="font-bold text-[#e50914] mb-1">{key}</div>
                <div className="text-neutral-300 leading-snug">{action}</div>
              </div>
            ))}
          </div>
        </DiagramFrame>
      );

    case 'multiscreen-mac-matrix':
      return (
        <DiagramFrame badge="Multi-Écrans" heading="Règle 1 MAC/écran vs connexions simultanées de la playlist" ariaLabel={title}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-white">
                <Tv className="w-4 h-4 text-[#e50914]" /> Salon · Smart TV
              </div>
              <div className="tabular-nums text-[11px] text-neutral-400">Licence MAC dédiée #1</div>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-white">
                <Smartphone className="w-4 h-4 text-[#e50914]" /> Mobile / Tablette
              </div>
              <div className="tabular-nums text-[11px] text-neutral-400">Licence MAC dédiée #2</div>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-white">
                <Laptop className="w-4 h-4 text-[#e50914]" /> PC / Apple TV
              </div>
              <div className="tabular-nums text-[11px] text-neutral-400">Licence MAC dédiée #3</div>
            </div>
          </div>
          <div className="mt-3 rounded-lg border border-red-900/50 bg-[#160708] px-3 py-2 text-xs text-neutral-200 flex items-center gap-2">
            <Monitor className="w-4 h-4 text-[#e50914] shrink-0" />
            <span>Une même playlist peut être enregistrée sur plusieurs écrans, mais ne lancez un flux simultané que si votre offre l’autorise.</span>
          </div>
        </DiagramFrame>
      );

    case 'trial-7day-plan':
      return (
        <DiagramFrame badge="Protocole d'Essai" heading="Plan de test méthodique sur 7 jours gratuits" ariaLabel={title}>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs">
            {[
              ['Jours 1–2', 'Store officiel + import M3U / Xtream via Device Key'],
              ['Jours 3–4', 'Test débit réel aux heures de pointe (20h–22h30) HD/4K'],
              ['Jours 5–6', 'Comparatif TV vs Box HDMI + Favoris & Hide Categories'],
              ['Jour 7', 'Décision finale : activation MAC de l’écran retenu'],
            ].map(([day, task]) => (
              <div key={day} className="rounded-lg border border-neutral-800 bg-[#121212] p-3 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-[#e50914]">
                  <Clock className="w-3.5 h-3.5" /> {day}
                </div>
                <p className="text-neutral-300 leading-snug">{task}</p>
              </div>
            ))}
          </div>
        </DiagramFrame>
      );

    case 'forum-filter-grid':
      return (
        <DiagramFrame badge="Esprit Critique" heading="4 filtres pour évaluer un retour forum ou Reddit" ariaLabel={title}>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            {[
              ['1. Lecteur vs Source', 'Vérifier si le souci vient de l’app ou d’un serveur IPTV saturé.'],
              ['2. Matériel cité', 'TV 2017 en Wi-Fi 2,4 GHz ≠ OLED 2024 ou boîtier RJ45.'],
              ['3. Ancienneté du fil', 'Les stores Tizen/webOS et versions évoluent vite en 2–3 ans.'],
              ['4. Bruit promotionnel', 'Écarter comptes jetables et liens APK tiers non vérifiés.'],
            ].map(([label, text]) => (
              <div key={label} className="rounded-lg border border-neutral-800 bg-[#121212] p-3">
                <div className="font-bold text-white mb-1">{label}</div>
                <div className="text-neutral-300 leading-snug">{text}</div>
              </div>
            ))}
          </div>
        </DiagramFrame>
      );

    case 'player-vs-ecosystem':
      return (
        <DiagramFrame badge="Architecture Comparée" heading="Lecteur universel neutre vs écosystème fournisseur" ariaLabel={title}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-emerald-900/50 bg-[#0b1610] p-3.5 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-white">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> IBO Player Pro (Lecteur neutre)
              </div>
              <p className="text-neutral-300">Disponible sur stores Smart TV/mobiles, sans contenu inclus, lit toute playlist standard M3U ou Xtream Codes.</p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-[#121212] p-3.5 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-white">
                <Globe className="w-4 h-4 text-[#e50914]" /> Service / Application fournisseur
              </div>
              <p className="text-neutral-300">Désigne une offre de contenus (parfois liée à une appli Android dédiée). Compatible IBO uniquement s’il remet du M3U ou Xtream.</p>
            </div>
          </div>
        </DiagramFrame>
      );

    default:
      return (
        <DiagramFrame badge="Information" heading={title} ariaLabel={title}>
          <div className="flex items-center justify-center gap-2 text-xs text-neutral-300 py-6">
            <XCircle className="w-4 h-4 text-[#e50914]" /> Schéma indisponible
          </div>
        </DiagramFrame>
      );
  }
}
