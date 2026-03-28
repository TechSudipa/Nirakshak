import { Shield, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="relative">
              <Shield className="text-blue-400 w-8 h-8" />
              <div className="absolute inset-0 blur-xl bg-blue-400/50"></div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Nirakshak AI
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {currentPage !== 'landing' && (
              <>
                <NavLink active={currentPage === 'dashboard'} onClick={() => onNavigate('dashboard')}>
                  Dashboard
                </NavLink>
                <NavLink active={currentPage === 'fir-generator'} onClick={() => onNavigate('fir-generator')}>
                  FIR Generator
                </NavLink>
                <NavLink active={currentPage === 'chat'} onClick={() => onNavigate('chat')}>
                  Legal Assistant
                </NavLink>
                <NavLink active={currentPage === 'analytics'} onClick={() => onNavigate('analytics')}>
                  Analytics
                </NavLink>
              </>
            )}
          </div>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && currentPage !== 'landing' && (
        <div className="md:hidden backdrop-blur-xl bg-black/50 border-t border-white/10">
          <div className="px-4 py-4 space-y-3">
            <MobileNavLink active={currentPage === 'dashboard'} onClick={() => { onNavigate('dashboard'); setMobileMenuOpen(false); }}>
              Dashboard
            </MobileNavLink>
            <MobileNavLink active={currentPage === 'fir-generator'} onClick={() => { onNavigate('fir-generator'); setMobileMenuOpen(false); }}>
              FIR Generator
            </MobileNavLink>
            <MobileNavLink active={currentPage === 'chat'} onClick={() => { onNavigate('chat'); setMobileMenuOpen(false); }}>
              Legal Assistant
            </MobileNavLink>
            <MobileNavLink active={currentPage === 'analytics'} onClick={() => { onNavigate('analytics'); setMobileMenuOpen(false); }}>
              Analytics
            </MobileNavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

function NavLink({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`text-sm font-medium transition-all duration-200 ${
        active
          ? 'text-blue-400'
          : 'text-gray-300 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
}

function MobileNavLink({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`block w-full text-left px-4 py-2 rounded-lg transition-all duration-200 ${
        active
          ? 'bg-blue-500/20 text-blue-400'
          : 'text-gray-300 hover:bg-white/5'
      }`}
    >
      {children}
    </button>
  );
}
