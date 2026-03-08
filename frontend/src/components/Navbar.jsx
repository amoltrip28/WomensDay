import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 backdrop-blur-xl bg-dark-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ background: 'var(--gradient-primary)' }}>
              ✨
            </div>
            <div>
              <span className="font-display text-xl font-bold gradient-text">HerStory</span>
              <span className="text-xs ml-1 text-primary-400 font-semibold">AI</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <NavLink to="/" current={location.pathname === '/'}>Home</NavLink>
            <NavLink to="/#legends" current={false}>Legends</NavLink>
            <Link to="/#ask-legend"
              className="btn-primary text-sm py-2 px-5">
              Ask a Legend
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            id="mobile-menu-toggle"
            className="md:hidden p-2 rounded-lg text-dark-400 hover:text-white hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-dark-950/95 backdrop-blur-xl animate-fade-in">
          <div className="px-4 py-4 space-y-2">
            <MobileNavLink to="/" onClick={() => setMobileOpen(false)}>Home</MobileNavLink>
            <MobileNavLink to="/#legends" onClick={() => setMobileOpen(false)}>Legends</MobileNavLink>
            <MobileNavLink to="/#ask-legend" onClick={() => setMobileOpen(false)}>Ask a Legend</MobileNavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

function NavLink({ to, current, children }) {
  return (
    <Link
      to={to}
      className={`text-sm font-medium transition-colors duration-200 ${
        current
          ? 'text-primary-400'
          : 'text-dark-300 hover:text-white'
      }`}
    >
      {children}
    </Link>
  );
}

function MobileNavLink({ to, onClick, children }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block px-4 py-2 rounded-lg text-dark-300 hover:text-white hover:bg-white/5 transition-colors"
    >
      {children}
    </Link>
  );
}
