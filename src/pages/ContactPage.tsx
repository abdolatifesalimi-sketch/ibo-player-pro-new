import React, { useState } from 'react';
import { CheckCircle2, Mail, Clock, MessageCircle } from 'lucide-react';
import { SUPPORT_EMAIL, WHATSAPP_URL, buildWhatsAppMessageUrl, openWhatsAppUrl } from '../data/contact';
import { WhatsAppIcon } from '../components/BrandAssets';
import { ContactSocialSection } from '../components/SocialLinks';

interface ContactPageProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sentData, setSentData] = useState<{ name: string; email: string; whatsappUrl: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Veuillez indiquer votre nom.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Veuillez indiquer une adresse e-mail valide.');
      return;
    }
    if (!trimmedMessage || trimmedMessage.length < 10) {
      setError('Votre message doit contenir au moins 10 caractères.');
      return;
    }

    const messageLines = [
      'Bonjour, je vous contacte depuis iboplayerpro.store :',
      '',
      `Nom : ${trimmedName}`,
      `E-mail : ${trimmedEmail}`,
      `Message : ${trimmedMessage}`,
    ];
    const whatsappUrl = buildWhatsAppMessageUrl(messageLines.join('\n'));
    setSentData({ name: trimmedName, email: trimmedEmail, whatsappUrl });
    openWhatsAppUrl(whatsappUrl);
  };

  return (
    <div className="bg-black text-white min-h-[70vh]">
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column: Intro Text */}
          <div className="space-y-6">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Restez avec nous en contact
            </h1>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              Nous serions ravis d’avoir de vos nouvelles ! Si vous avez des questions sur votre activation MAC, votre
              IPTV abonnement ou la configuration sur Smart TV, n’hésitez pas à nous écrire via WhatsApp ou ce
              formulaire.
            </p>

            <div className="pt-2 space-y-4 border-t border-neutral-900">
              <div className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-white">WhatsApp Direct</p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contacter le support sur WhatsApp"
                    title="Contacter sur WhatsApp"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#112519] border border-[#25D366]/50 hover:border-[#25D366] text-[#25D366] transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#e50914] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">Support client</p>
                  <p className="text-sm text-neutral-400">{SUPPORT_EMAIL}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#e50914] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">Horaires d’assistance</p>
                  <p className="text-sm text-neutral-400">Disponible 7j/7 — réponse rapide par WhatsApp et e-mail</p>
                </div>
              </div>
              <ContactSocialSection />
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="/activation"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/activation');
                }}
                className="text-xs font-semibold text-[#ff2b35] hover:underline"
              >
                Accéder à l’activation MAC →
              </a>
              <span className="text-neutral-700" aria-hidden="true">
                ·
              </span>
              <a
                href="/#faq"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', '#faq');
                }}
                className="text-xs font-semibold text-neutral-300 hover:text-white"
              >
                Consulter la FAQ →
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">Envoyez un message</h2>

            {sentData ? (
              <div className="rounded-xl bg-[#141414] border border-neutral-800 p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Message prêt</h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Merci <strong className="text-white">{sentData.name}</strong>. Votre demande liée à l’adresse{' '}
                  <strong className="text-white">{sentData.email}</strong> a bien été préparée pour notre équipe.
                </p>
                <div className="pt-1 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={sentData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-2.5 rounded-md bg-white text-black font-bold text-sm hover:bg-neutral-200 transition-colors"
                  >
                    Finaliser l’envoi
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSentData(null);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-6 py-2.5 rounded-md bg-neutral-900 border border-neutral-700 text-neutral-200 font-semibold text-sm hover:border-neutral-500 hover:text-white transition-colors cursor-pointer"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Nom
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom"
                    className="w-full rounded-md bg-white text-neutral-900 placeholder:text-neutral-500 px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-[#e50914]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                    className="w-full rounded-md bg-white text-neutral-900 placeholder:text-neutral-500 px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-[#e50914]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Décrivez votre question ou précisez votre appareil / adresse MAC..."
                    className="w-full rounded-md bg-white text-neutral-900 placeholder:text-neutral-500 px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-[#e50914] resize-y"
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
                  Envoyer
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
