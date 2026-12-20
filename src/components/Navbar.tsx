import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandAssets';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Accueil', path: '/', hash: undefined, isActive: currentPath === '/' },
    { label: 'Tarifs', path: '/', hash: '#tarifs', isActive: false },
    { label: 'Téléchargement', path: '/', hash: '#telechargement', isActive: false },
    { label: 'Activation', path: '/activation', hash: undefined, isActive: currentPath === '/activation' },
    {
      label: 'Blog',
      path: '/blog',
      hash: undefined,
      isActive: currentPath === '/blog' || currentPath.startsWith('/blog/'),
    },
    { label: 'Aide', path: '/aide', hash: undefined, isActive: currentPath === '/aide', ariaLabel: 'Centre d’aide IBO Player Pro' },
    { label: 'Contact', path: '/contact', hash: undefined, isActive: currentPath === '/contact' },
    { label: 'FAQ', path: '/', hash: '#faq', isActive: false },
  ];

  const handleNavClick = (e: React.MouseEvent, path: string, hash?: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path, hash);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-black/[0.97] border-b border-neutral-900">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e50914] rounded shrink-0"
          aria-label="IBO Player Pro - Accueil"
        >
          <BrandLogo />
        </a>

        <nav className="hidden md:flex items-center gap-4 lg:gap-6" aria-label="Navigation principale">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.hash ? `${item.path}${item.hash}` : item.path}
              onClick={(e) => handleNavClick(e, item.path, item.hash)}
              aria-label={item.ariaLabel}
              className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e50914] rounded ${
                item.isActive ? 'text-[#ff2b35] font-semibold' : 'text-neutral-200 hover:text-[#ff2b35]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-neutral-800 bg-[#0d0d0d] text-white hover:border-[#e50914] transition-colors"
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-900 bg-black px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.hash ? `${item.path}${item.hash}` : item.path}
              onClick={(e) => handleNavClick(e, item.path, item.hash)}
              className={`block px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                item.isActive
                  ? 'bg-[#e50914]/15 text-[#ff2b35] font-semibold'
                  : 'text-neutral-200 hover:bg-neutral-900 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
