import React, { useState, useEffect } from 'react';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import SearchBar from '@theme/SearchBar';
import CookieTrackingLogin, { CookieTrackingSignup } from '@site/src/component/CookieTracking';
import styles from './styles.module.css';
import { signUpTargetFor } from '@site/src/component/signUpHref';

function getStoredTheme() {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.getAttribute('data-theme') || 'dark';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('theme', theme); } catch {}
}

// Three-way color mode: the user's explicit choice ('system' | 'light' | 'dark')
// is stored under 'theme-choice'; the resolved theme is written to 'theme'
// (which Docusaurus' inline script reads on next load). 'system' follows the OS.
const THEME_CHOICES = ['system', 'light', 'dark'];
function getStoredChoice() {
  if (typeof localStorage === 'undefined') return 'system';
  try {
    const c = localStorage.getItem('theme-choice');
    if (THEME_CHOICES.includes(c)) return c;
    // migrate a prior light/dark preference so existing users aren't reset
    const legacy = localStorage.getItem('theme');
    if (legacy === 'light' || legacy === 'dark') return legacy;
    return 'system';
  } catch { return 'system'; }
}
function systemTheme() {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function applyThemeChoice(choice) {
  const theme = choice === 'system' ? systemTheme() : choice;
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('theme', theme);
    localStorage.setItem('theme-choice', choice);
  } catch {}
}

const NAV_LINKS = [
  { to: '/support/docs/', label: 'Home', icon: HomeIcon },
  { to: '/support/docs/agent-skills/', label: 'Skills', icon: SkillsIcon },
  { to: '/support/docs/testmu-mcp-server/', label: 'MCP Server', icon: McpIcon },
  { to: '/support/api-doc/', label: 'APIs Reference', icon: ApiIcon },
  { to: '/support/faq/', label: 'FAQs', icon: FaqIcon },
  { to: 'https://www.testmuai.com/pricing/', label: 'Pricing', icon: PricingIcon, external: true },
  { to: 'https://changelog.testmuai.com/', label: 'Changelog', icon: ChangelogIcon, external: true },
];

function HomeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function ApiIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function FaqIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function SkillsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.09 5.26L19.5 9l-5.41 1.74L12 16l-2.09-5.26L4.5 9l5.41-1.74L12 2z" />
      <path d="M18.5 14l.95 2.55L22 17.5l-2.55.95L18.5 21l-.95-2.55L15 17.5l2.55-.95L18.5 14z" />
    </svg>
  );
}

function McpIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  );
}

function PricingIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  );
}

function ChangelogIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v5h5" />
      <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" />
      <path d="M12 7v5l4 2" />
    </svg>
  );
}

// Small outbound-link glyph shown on nav items that open in a new tab.
function ExternalLinkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginLeft: '1px', opacity: 0.75 }}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function MonitorIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

function isActiveLink(pathname, to, label) {
  if (!pathname || !to) return false;
  const normalizedPath = pathname.toLowerCase();
  const normalizedTo = to.toLowerCase();

  const AGENT_SKILLS_PATHS = ['/support/docs/agent-skills/', '/support/docs/agent-skills'];
  // Home link (/support/docs/) - only match exact /support/docs/ or /support/docs
  if (label === 'Home') {
    return normalizedPath === '/support/docs/' || normalizedPath === '/support/docs';
  }
  // Skills link - only match the agent-skills doc itself
  if (label === 'Skills') {
    return AGENT_SKILLS_PATHS.includes(normalizedPath);
  }
  // API Reference should match any /support/api-doc/* path
  if (normalizedTo.startsWith('/support/api-doc/')) return normalizedPath.startsWith('/support/api-doc/');
  // FAQ should match any /support/faq/* path
  if (normalizedTo.startsWith('/support/faq/')) return normalizedPath.startsWith('/support/faq/');
  return normalizedPath.startsWith(normalizedTo);
}

function HamburgerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function DotsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
    </svg>
  );
}

const MOBILE_BREAKPOINT = 996;

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);

  return matches;
}

// Sign-up link per docs page: "/register/?redirectTo=<product app URL>" (see
// src/component/signUpHref.js). Pages not listed keep /register/.
function signUpHrefFor(pathname) {
  const target = signUpTargetFor(pathname);
  return target ? `/register/?redirectTo=${target}` : '/register/';
}

export default function Navbar() {
  const { siteConfig } = useDocusaurusContext();
  const searchEnabled = siteConfig.customFields?.typesenseEnabled !== false;
  const location = useLocation();
  const signUpHref = signUpHrefFor(location.pathname);
  const [colorMode, setColorModeState] = useState(getStoredTheme);
  const [themeChoice, setThemeChoice] = useState(getStoredChoice);
  const [dotsOpen, setDotsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT}px)`);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setColorModeState(getStoredTheme());
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  // Re-apply the stored choice on mount (so 'system' resolves against the OS).
  useEffect(() => { applyThemeChoice(getStoredChoice()); }, []);

  // While on 'system', follow live OS light/dark changes.
  useEffect(() => {
    if (themeChoice !== 'system' || typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyThemeChoice('system');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [themeChoice]);

  // Close menus on route change
  useEffect(() => {
    // setDotsOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Close mobile drawer when switching to desktop viewport
  useEffect(() => {
    if (!isMobile) setMobileMenuOpen(false);
  }, [isMobile]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen || !isMobile) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [mobileMenuOpen, isMobile]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    function handleKeyDown(e) {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);
  /*
  useEffect(() => {
    if (!dotsOpen) return;
    function handleClick(e) {
      if (!e.target.closest('[data-dots-menu]')) setDotsOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [dotsOpen]);
  */

  function selectTheme(choice) {
    applyThemeChoice(choice);
    setThemeChoice(choice);
    setColorModeState(getStoredTheme());
  }

  function triggerSearch() {
    const btn = document.querySelector('.DocSearch-Button');
    if (btn) btn.click();
  }

  return (
    <nav className={styles.navbar}>
      {/* Hidden sentinel for Docusaurus scroll offset calculation */}
      <div className="navbar" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100px', pointerEvents: 'none', visibility: 'hidden', zIndex: -1 }} aria-hidden="true" />

      {/* ── Desktop Row 1 ── */}
      <div className={styles.row1}>
        <button
          type="button"
          className={styles.hamburgerBtn}
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <HamburgerIcon />
        </button>

        <a href="https://www.testmuai.com" className={styles.logoLink}>
          <img src="/support/img/testmuai-logo-light.svg" alt="TestMu AI" className={`${styles.logoLight} no-zoom`} height="32" />
          <img src="/support/img/testmuai-logo-dark.svg" alt="TestMu AI" className={`${styles.logoDark} no-zoom`} height="32" />
        </a>

        {/* Search — hidden on mobile */}
        <div className={styles.searchGroup}>
          <div className={styles.searchWrapper}>
            {searchEnabled && <SearchBar />}
          </div>
        </div>

        {/* Right buttons — hidden on mobile */}
        <div className={styles.row1Right}>
          <a href="https://github.com/LambdaTest" target="_blank" rel="noopener noreferrer" className={styles.iconLink}>
            <GithubIcon />
            <span>GitHub</span>
          </a>
          <a href="/login/" className={styles.loginLink} onClick={CookieTrackingLogin}>Login</a>
          <a id="signbtn" href={signUpHref} className={styles.getStartedBtn} onClick={CookieTrackingSignup}>
            <span>Get Started Free</span> <span className={styles.arrow}>&rsaquo;</span>
          </a>
          <div className={styles.themeSegment} role="group" aria-label="Color theme">
            <button
              type="button"
              className={`${styles.themeSegmentBtn} ${themeChoice === 'system' ? styles.themeSegmentBtnActive : ''}`}
              onClick={() => selectTheme('system')}
              aria-label="System theme"
              aria-pressed={themeChoice === 'system'}
            >
              <MonitorIcon />
            </button>
            <button
              type="button"
              className={`${styles.themeSegmentBtn} ${themeChoice === 'light' ? styles.themeSegmentBtnActive : ''}`}
              onClick={() => selectTheme('light')}
              aria-label="Light mode"
              aria-pressed={themeChoice === 'light'}
            >
              <SunIcon />
            </button>
            <button
              type="button"
              className={`${styles.themeSegmentBtn} ${themeChoice === 'dark' ? styles.themeSegmentBtnActive : ''}`}
              onClick={() => selectTheme('dark')}
              aria-label="Dark mode"
              aria-pressed={themeChoice === 'dark'}
            >
              <MoonIcon />
            </button>
          </div>
        </div>

        {/* Mobile-only: search */}
        <div className={styles.mobileRight}>
          <button className={styles.mobileIconBtn} onClick={triggerSearch} aria-label="Search">
            <SearchIcon />
          </button>
          {/*
          <div className={styles.dotsWrapper} data-dots-menu="true">
            <button className={styles.mobileIconBtn} onClick={() => setDotsOpen(o => !o)} aria-label="More options">
              <DotsIcon />
            </button>
            {dotsOpen && (
              <div className={styles.dotsDropdown}>
                <a href="https://github.com/LambdaTest" target="_blank" rel="noopener noreferrer" className={styles.dotsItem}>
                  <GithubIcon /><span>GitHub</span>
                </a>
                <a href="/login/" className={styles.dotsItem}>Login</a>
                <a href={signUpHref} className={`${styles.dotsItem} ${styles.dotsItemCta}`}>Get Started Free</a>
              </div>
            )}
          </div>
          */}
        </div>
      </div>

      {/* ── Desktop Row 2 (nav links) ── */}
      <div className={styles.row2}>
        <div className={styles.row2Inner}>
          {NAV_LINKS.map(({ to, label, icon: Icon, external }) => (
            <a
              key={to}
              href={to}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`${styles.navLink} ${isActiveLink(location.pathname, to, label) ? styles.navLinkActive : ''}`}
            >
              <Icon />
              <span>{label}</span>
              {external ? <ExternalLinkIcon /> : null}
            </a>
          ))}
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      {mobileMenuOpen && isMobile && (
        <>
          <button
            type="button"
            className={styles.mobileOverlay}
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          />
          <div className={styles.mobileDrawer} role="dialog" aria-modal="true" aria-label="Navigation menu">
            <div className={styles.mobileDrawerHeader}>
              <a href="https://www.testmuai.com" className={styles.logoLink}>
                <img src="/support/img/testmuai-logo-light.svg" alt="TestMu AI" className={`${styles.logoLight} no-zoom`} height="32" />
                <img src="/support/img/testmuai-logo-dark.svg" alt="TestMu AI" className={`${styles.logoDark} no-zoom`} height="32" />
              </a>
              <div className={styles.mobileDrawerHeaderActions}>
                <div className={styles.mobileThemeToggle}>
                  <button
                    type="button"
                    className={`${styles.mobileThemeToggleBtn} ${themeChoice === 'system' ? styles.mobileThemeToggleBtnActive : ''}`}
                    onClick={() => selectTheme('system')}
                    aria-label="System theme"
                  >
                    <MonitorIcon />
                  </button>
                  <button
                    type="button"
                    className={`${styles.mobileThemeToggleBtn} ${themeChoice === 'light' ? styles.mobileThemeToggleBtnActive : ''}`}
                    onClick={() => selectTheme('light')}
                    aria-label="Light mode"
                  >
                    <SunIcon />
                  </button>
                  <button
                    type="button"
                    className={`${styles.mobileThemeToggleBtn} ${themeChoice === 'dark' ? styles.mobileThemeToggleBtnActive : ''}`}
                    onClick={() => selectTheme('dark')}
                    aria-label="Dark mode"
                  >
                    <MoonIcon />
                  </button>
                </div>
                <button type="button" className={styles.mobileDrawerCloseBtn} onClick={() => setMobileMenuOpen(false)} aria-label="Close navigation menu">
                  <CloseIcon />
                </button>
              </div>
            </div>

            <a id="signbtn-mobile" href={signUpHref} className={styles.mobileMenuGetStarted} onClick={CookieTrackingSignup}>
              Get Started
            </a>

            <nav className={styles.mobileDrawerNav}>
              {NAV_LINKS.map(({ to, label, external }) => (
                <a
                  key={to}
                  href={to}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={`${styles.mobileMenuLink} ${isActiveLink(location.pathname, to, label) ? styles.mobileMenuLinkActive : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{label}</span>
                  {external ? <ExternalLinkIcon /> : null}
                </a>
              ))}

              <div className={styles.mobileMenuDivider} />

              <a
                href="https://github.com/LambdaTest"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mobileMenuLink}
                onClick={() => setMobileMenuOpen(false)}
              >
                <GithubIcon />
                <span>GitHub</span>
              </a>
              <a
                href="/login/"
                className={styles.mobileMenuLink}
                onClick={(e) => {
                  CookieTrackingLogin(e);
                  setMobileMenuOpen(false);
                }}
              >
                <span>Login</span>
              </a>
            </nav>
          </div>
        </>
      )}

    </nav>
  );
}
