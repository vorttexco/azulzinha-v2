import { useState, useEffect } from 'react';
import { Menu, X, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Para sua empresa', href: '#empresa' },
    { label: 'Para você', href: '#voce' },
    { label: 'Blog', href: '#blog' },
    { label: 'Ajuda', href: '#ajuda' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">a</span>
            </div>
            <div className="flex flex-col">
              <span className={`font-bold text-lg leading-tight ${isScrolled ? 'text-brand-blue' : 'text-white'}`}>
                azulzinha
              </span>
              <span className={`text-[10px] leading-tight ${isScrolled ? 'text-brand-blue' : 'text-white/80'}`}>
                powered by VISA
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-brand-orange ${
                  isScrolled ? 'text-neutral-700' : 'text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              className={`p-2 rounded-full transition-colors ${
                isScrolled
                  ? 'text-neutral-600 hover:bg-neutral-100'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Buscar"
            >
              <Search className="w-5 h-5" />
            </button>
            <a
              href="#portal"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                isScrolled ? 'text-neutral-700' : 'text-white'
              }`}
            >
              <User className="w-5 h-5" />
              Portal de Acesso
            </a>
            <Button
              className="bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-6"
            >
              Peça a sua azulzinha
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled
                ? 'text-neutral-700 hover:bg-neutral-100'
                : 'text-white hover:bg-white/10'
            }`}
            aria-label="Menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg transition-all duration-300 ${
          isMobileMenuOpen
            ? 'opacity-100 visible translate-y-0'
            : 'opacity-0 invisible -translate-y-2'
        }`}
      >
        <nav className="flex flex-col p-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="py-3 px-4 text-neutral-700 font-medium hover:bg-neutral-50 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <hr className="my-3 border-neutral-200" />
          <a
            href="#portal"
            className="py-3 px-4 text-neutral-700 font-medium hover:bg-neutral-50 rounded-lg transition-colors flex items-center gap-2"
          >
            <User className="w-5 h-5" />
            Portal de Acesso
          </a>
          <Button
            className="mt-4 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold w-full"
          >
            Peça a sua azulzinha
          </Button>
        </nav>
      </div>
    </header>
  );
}
