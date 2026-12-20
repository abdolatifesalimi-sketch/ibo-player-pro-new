import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { BrandLogo, PaymentLogos, WhatsAppIcon } from './BrandAssets';
import { FooterSocialLinks } from './SocialLinks';
import { WHATSAPP_URL } from '../data/contact';

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLink = (e: React.MouseEvent, path: string, hash?: string) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <footer className="bg-black border-t border-neutral-900 pt-14 pb-8 relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-neutral-900">
          {/* Col 1: Brand + WhatsApp Contact */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block focus-visible:outline-2 focus-visible:outline-[#e50914] rounded"
            >
              <BrandLogo lazy />
            </a>
            <p className="text-sm leading-relaxed text-neutral-400">
              Avec nos formules IPTV abonnement 4K/Full HD et notre service d’activation par adresse MAC pour IBO Player
              Pro, profitez d’une vaste sélection de chaînes internationales, de films et de séries en toute stabilité.
            </p>
            <div className="pt-1 space-y-3.5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contacter le support sur WhatsApp"
                title="Contacter sur WhatsApp"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[#0d1410] border border-[#25D366]/30 hover:border-[#25D366]/65 hover:bg-[#101c15] text-xs font-semibold text-neutral-100 hover:text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e50914]"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Assistance WhatsApp</span>
              </a>
              <FooterSocialLinks />
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-white uppercase mb-4">NAVIGATION</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-white transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a
                  href="/#tarifs"
                  onClick={(e) => handleLink(e, '/', '#tarifs')}
                  className="hover:text-white transition-colors"
                >
                  Tarifs &amp; Abonnements
                </a>
              </li>
              <li>
                <a
                  href="/#telechargement"
                  onClick={(e) => handleLink(e, '/', '#telechargement')}
                  className="hover:text-white transition-colors"
                >
                  Télécharger IBO Player Pro
                </a>
              </li>
              <li>
                <a
                  href="/activation"
                  onClick={(e) => handleLink(e, '/activation')}
                  className="hover:text-white transition-colors"
                >
                  Activation IBO Player Pro
                </a>
              </li>
              <li>
                <a href="/blog" onClick={(e) => handleLink(e, '/blog')} className="hover:text-white transition-colors">
                  Blog &amp; Guides IPTV
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => handleLink(e, '/', '#faq')}
                  className="hover:text-white transition-colors"
                >
                  Foire aux questions (FAQ)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Légal & Support */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-white uppercase mb-4">LÉGAL &amp; SUPPORT</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <a
                  href="/a-propos"
                  onClick={(e) => handleLink(e, '/a-propos')}
                  className="hover:text-white transition-colors"
                >
                  À propos de nous
                </a>
              </li>
              <li>
                <a
                  href="/aide"
                  onClick={(e) => handleLink(e, '/aide')}
                  className="hover:text-white transition-colors"
                >
                  Centre d’aide
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="hover:text-white transition-colors"
                >
                  Contactez-nous
                </a>
              </li>
              <li>
                <a
                  href="/confidentialite"
                  onClick={(e) => handleLink(e, '/confidentialite')}
                  className="hover:text-white transition-colors"
                >
                  Politique de Confidentialité
                </a>
              </li>
              <li>
                <a
                  href="/livraison-activation"
                  onClick={(e) => handleLink(e, '/livraison-activation')}
                  className="hover:text-white transition-colors"
                >
                  Livraison et Activation
                </a>
              </li>
              <li>
                <a
                  href="/conditions"
                  onClick={(e) => handleLink(e, '/conditions')}
                  className="hover:text-white transition-colors"
                >
                  Conditions Générales de Vente
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Paiements sécurisés */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">PAIEMENTS SÉCURISÉS</h3>
            <p className="text-sm leading-relaxed text-neutral-400">
              La sécurité de vos transactions est assurée par un protocole de chiffrement SSL avancé, garantissant une
              protection optimale de vos données.
            </p>
            <PaymentLogos />
          </div>
        </div>

        <div className="pt-7 text-center text-xs text-neutral-400">
          © 2026 IBO Player Pro — iboplayerpro.store. Tous droits réservés.
        </div>
      </div>

      {showTopBtn && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Revenir en haut de la page"
          className="fixed bottom-5 right-5 z-30 w-10 h-10 rounded-full bg-[#e50914] hover:bg-[#b91c1c] text-white shadow-lg shadow-red-950/50 flex items-center justify-center transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </footer>
  );
}
