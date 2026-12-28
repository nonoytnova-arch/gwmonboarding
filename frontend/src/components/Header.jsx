/*
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const NAV_LINKS = [
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/fleet', label: 'Fleet' },
  { to: '/quality-safety', label: 'Quality & Safety' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' }
];

export default function Header() {
  const { language, changeLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link to="/" className="brand" onClick={close}>
          {t('appName')}
          <span className="sub">{t('appTagline')}</span>
        </Link>

        <nav className="nav-links">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/partner" className="nav-cta">Partner With Us</Link>
        </nav>

        <div className="header-actions">
          <div className="lang-toggle">
            <button className={language === 'en' ? 'active' : ''} onClick={() => changeLanguage('en')}>EN</button>
            <button className={language === 'hi' ? 'active' : ''} onClick={() => changeLanguage('hi')}>हिं</button>
          </div>
        </div>

        <button className="nav-toggle" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <nav className="nav-drawer">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={close}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/partner" className="nav-link nav-cta" onClick={close}>Partner With Us</Link>
        </nav>
      )}
    </header>
  );
}
*/

import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const NAV_LINKS = [
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/fleet', label: 'Fleet' },
  { to: '/quality-safety', label: 'Quality & Safety' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' }
];

export default function Header() {
  const { language, changeLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
  }

  return (
    <header className="site-header">

      <div className="container site-header-inner">

        {/* BRAND */}
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-name">{t('appName')}</span>
          <span className="sub">{t('appTagline')}</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="nav-links" aria-label="Main navigation">

          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <Link to="/partner" className="nav-cta">
            Partner With Us
          </Link>

        </nav>

        {/* LANGUAGE SWITCH */}
        <div className="header-actions">

          <div className="lang-toggle" aria-label="Select language">

            <button
              type="button"
              className={language === 'en' ? 'active' : ''}
              onClick={() => changeLanguage('en')}
              aria-pressed={language === 'en'}
            >
              EN
            </button>

            <button
              type="button"
              className={language === 'hi' ? 'active' : ''}
              onClick={() => changeLanguage('hi')}
              aria-pressed={language === 'hi'}
            >
              हिं
            </button>

          </div>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="nav-toggle"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? '✕' : '☰'}
        </button>

      </div>

      {/* MOBILE NAVIGATION */}
      {open && (
        <nav
          className="nav-drawer"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >

          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={close}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <Link
            to="/partner"
            className="nav-link nav-cta"
            onClick={close}
          >
            Partner With Us
          </Link>

        </nav>
      )}

    </header>
  );
}
