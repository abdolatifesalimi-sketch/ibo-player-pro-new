import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ACTIVATION_OPTIONS } from '../data/plans';
import { ACTIVATION_FAQS } from '../data/faqs';
import { MiniEmblem } from '../components/BrandAssets';
import { buildWhatsAppMessageUrl, openWhatsAppUrl } from '../data/contact';
import { FaqAccordion } from '../components/FaqAccordion';

interface ActivationPageProps {
  onNavigate: (path: string, hash?: string) => void;
}

const MAC_REGEX = /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/;

export function ActivationPage({ onNavigate }: ActivationPageProps) {
  const [macAddress, setMacAddress] = useState('');
  const [duration, setDuration] = useState<'12-mois' | 'a-vie'>('12-mois');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    mac: string;
    label: string;
    ref: string;
    name: string;
    note: string;
    whatsappUrl: string;
  } | null>(null);

  const handleMacChange = (value: string) => {
    const cleaned = value.replace(/[^0-9a-fA-F:]/g, '').slice(0, 17);
    setMacAddress(cleaned);
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedMac = macAddress.trim();
    if (!MAC_REGEX.test(trimmedMac)) {
      setError('Veuillez saisir une adresse MAC valide au format aa:bb:cc:00:00:00 (6 paires hexadécimales).');
      return;
    }

    const selected = ACTIVATION_OPTIONS.find((opt) => opt.id === duration) ?? ACTIVATION_OPTIONS[0];
    const ref = `ACT-${Math.floor(100000 + Math.random() * 900000)}`;
    const normalizedMac = trimmedMac.toLowerCase();
    const trimmedName = name.trim();
    const trimmedNote = note.trim();

    const messageLines = [
      'Bonjour, je souhaite activer ma licence IBO Player Pro :',
      '',
      `Référence : ${ref}`,
      `Offre : ${selected.label}`,
      `Adresse MAC : ${normalizedMac}`,
      ...(trimmedName ? [`Nom : ${trimmedName}`] : []),
      ...(trimmedNote ? [`Remarque : ${trimmedNote}`] : []),
    ];
    const whatsappUrl = buildWhatsAppMessageUrl(messageLines.join('\n'));

    setSubmittedData({
      mac: normalizedMac,
      label: selected.label,
      ref,
      name: trimmedName,
      note: trimmedNote,
      whatsappUrl,
    });
    openWhatsAppUrl(whatsappUrl);
  };

  return (
    <div className="bg-black text-white">
      {/* Top Centered Dark-Gray Activation Card */}
      <section className="max-w-[920px] mx-auto px-4 sm:px-6 pt-10 pb-12">
        <div className="max-w-[760px] mx-auto rounded-xl bg-[#161616] border border-neutral-800 p-6 sm:p-9 shadow-2xl">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-7">
            Activation IBO Player Pro
          </h1>

          {submittedData ? (
            <div className="text-center space-y-4 py-6">
              <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-bold text-white">Demande d’activation prête</h2>
              <p className="text-sm text-neutral-300 leading-relaxed max-w-md mx-auto">
                Référence <span className="tabular-nums text-white font-semibold">{submittedData.ref}</span> pour l’adresse
                MAC <span className="tabular-nums tracking-wide text-white font-semibold">{submittedData.mac}</span> ({submittedData.label}
                {submittedData.name ? `, ${submittedData.name}` : ''}). Redémarrez votre application une fois la
                validation finalisée.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={submittedData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-md bg-white text-black font-bold text-sm hover:bg-neutral-200 transition-colors"
                >
                  Finaliser la demande
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedData(null);
                    setMacAddress('');
                    setName('');
                    setNote('');
                  }}
                  className="px-6 py-2.5 rounded-md bg-neutral-900 border border-neutral-700 text-neutral-200 font-semibold text-sm hover:border-neutral-500 hover:text-white transition-colors cursor-pointer"
                >
                  Activer un autre appareil
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="mac-address" className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Adresse MAC
                </label>
                <input
                  id="mac-address"
                  type="text"
                  required
                  value={macAddress}
                  onChange={(e) => handleMacChange(e.target.value)}
                  placeholder="aa:bb:cc:00:00:00"
                  className="w-full rounded-md bg-[#262626] border border-neutral-700 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 tabular-nums tracking-wide focus:border-[#e50914] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="activation-duration" className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Durée d’activation
                </label>
                <select
                  id="activation-duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value as '12-mois' | 'a-vie')}
                  className="w-full rounded-md bg-[#262626] border border-neutral-700 px-3.5 py-2.5 text-sm text-white focus:border-[#e50914] focus:outline-none"
                >
                  {ACTIVATION_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="activation-name" className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Nom (facultatif)
                </label>
                <input
                  id="activation-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nom complet"
                  className="w-full rounded-md bg-[#262626] border border-neutral-700 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#e50914] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="activation-note" className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Remarque (facultatif)
                </label>
                <textarea
                  id="activation-note"
                  rows={4}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Remarque"
                  className="w-full rounded-md bg-[#262626] border border-neutral-700 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#e50914] focus:outline-none resize-y"
                />
              </div>

              {error && (
                <p className="text-xs text-red-400 bg-red-950/50 border border-red-900/60 rounded-md px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-md bg-white text-black font-bold text-sm hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                Activer maintenant
              </button>

              <div className="pt-3 flex justify-center">
                <MiniEmblem />
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Explanatory Sections Below */}
      <section className="max-w-[920px] mx-auto px-4 sm:px-6 pb-14 space-y-8">
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white">Activation IBO Player Pro</h2>
          <p className="text-sm text-neutral-300 leading-relaxed">
            Nous proposons l’activation de licence <strong className="text-white">IBO Player Pro</strong> par adresse MAC,
            compatible avec Smart TV (Samsung Tizen, LG webOS, Android TV, Google TV, Apple TV, etc.).
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white">Activation 12 Mois – 5€</h2>
          <p className="text-sm text-neutral-300 leading-relaxed">
            Cette formule vous permet de profiter de la licence IBO Player Pro pendant une durée de{' '}
            <strong className="text-white">12 mois</strong> à partir de la date d’activation. C’est une solution idéale
            pour équiper un téléviseur ou tester l’application sur une longue période à petit prix.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white">Activation à Vie – 10€</h2>
          <p className="text-sm text-neutral-300 leading-relaxed">
            Cette formule vous offre une <strong className="text-white">activation définitive (à vie)</strong> de
            l’application IBO Player Pro sur votre adresse MAC. Un seul règlement, aucun renouvellement à prévoir : vous
            profitez du lecteur sans limite de durée.
          </p>
        </div>

        <hr className="border-neutral-800" />

        <div className="space-y-2.5">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Information Importante</span>
          </h2>
          <p className="text-sm text-neutral-300 leading-relaxed">
            L’activation IBO Player Pro correspond uniquement à la licence du lecteur applicatif. Elle constitue un
            service distinct qui n’inclut pas automatiquement d’abonnement IPTV ; si vous souhaitez également un
            abonnement IPTV 12 mois, vous devez sélectionner et commander séparément un{' '}
            <a
              href="/#tarifs"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', '#tarifs');
              }}
              className="text-[#ff2b35] hover:underline font-semibold"
            >
              Pack IPTV abonnement 12 mois
            </a>
            .
          </p>
        </div>
      </section>

      {/* Activation FAQ */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-4 pb-20">
        <FaqAccordion title="FAQs activation IBO Player Pro" items={ACTIVATION_FAQS} />
      </section>
    </div>
  );
}
