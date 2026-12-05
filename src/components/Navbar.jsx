import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/gymData.js';
import BrandLogo from './BrandLogo.jsx';
import { CloseIcon, MenuIcon } from './Icons.jsx';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#inicio" className="navbar__brand" aria-label="MacielFit - Voltar ao início">
          <BrandLogo size="sm" />
        </a>

        <nav className="navbar__nav" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a href="#contato" className="btn btn--gold navbar__cta">
            Aula Experimental
          </a>
          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navbar__mobile" role="dialog" aria-label="Menu de navegação">
          <nav className="container navbar__mobile-nav">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="navbar__mobile-link"
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
            <a href="#contato" className="btn btn--gold btn--full" onClick={handleLinkClick}>
              Agendar Aula Experimental
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
