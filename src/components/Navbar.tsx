import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Lock } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, targetPath: string) => {
    if (location.pathname === targetPath && !location.search && !location.hash) {
      e.preventDefault();
      setIsOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Featured Work', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-brand-dark/85 backdrop-blur-xl border-b border-white/10 py-2' : 'bg-transparent py-3 sm:py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" onClick={(e) => handleNavClick(e, '/')} className="flex items-center gap-2 relative z-50 shrink-0">
            <img src="https://i.imgur.com/96Q9RnA.jpeg" alt="Liquid Rubber Tech Logo" className="h-11 sm:h-12 w-auto object-contain rounded-full shadow-[0_0_15px_rgba(57,255,20,0.3)]" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className={`text-xs xl:text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:text-brand-green relative group whitespace-nowrap ${location.pathname === link.path ? 'text-brand-green' : 'text-gray-300'}`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-full h-[2px] bg-brand-green rounded-full transition-transform duration-300 ${location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
              </Link>
            ))}
            <Link 
              to="/admin/gallery" 
              className="px-3.5 py-2 rounded-full border border-white/10 hover:border-brand-green/40 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
              <Lock className="w-3.5 h-3.5 text-brand-green shrink-0" /> Admin Portal
            </Link>
            <a 
              href="https://wa.me/26876610372?text=Hello%20Liquid%20Rubber%20Tech%20Investments%2C%20I%20would%20like%20to%20request%20a%20quote."
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 xl:ml-2 px-5 xl:px-7 py-2.5 xl:py-3 rounded-full bg-brand-green text-black font-bold text-xs xl:text-sm hover:bg-brand-blue transition-colors duration-300 glow-green hover:glow-blue whitespace-nowrap"
            >
              GET QUOTE
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center relative z-50">
            <button 
              type="button"
              onClick={() => setIsOpen(!isOpen)} 
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-gray-300 hover:text-white hover:bg-white/5 focus:outline-none"
            >
              {isOpen ? <X className="w-7 h-7 text-brand-green" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden absolute top-full left-0 w-full h-[calc(100dvh-4.75rem)] bg-brand-dark/98 backdrop-blur-3xl border-t border-white/10 overflow-y-auto shadow-2xl flex flex-col"
          >
            <div className="px-6 py-8 sm:py-10 flex flex-col space-y-6 sm:space-y-8 flex-grow">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                >
                  <Link
                    to={link.path}
                    onClick={(e) => handleNavClick(e, link.path)}
                    className={`block text-2xl sm:text-3xl font-display font-bold tracking-wider py-1 ${location.pathname === link.path ? 'text-brand-green' : 'text-white hover:text-brand-blue'} transition-colors`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.06 }}
              >
                <Link
                  to="/admin/gallery"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-2 text-xl sm:text-2xl font-display font-bold text-gray-300 hover:text-brand-green transition-colors py-3 border-b border-white/5 w-full"
                >
                  <Lock className="w-5 h-5 text-brand-green shrink-0" /> Admin Portal
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: (navLinks.length + 1) * 0.06 }}
                className="pt-6 mt-auto mb-6 border-t border-white/10"
              >
                <a 
                  href="https://wa.me/26876610372?text=Hello%20Liquid%20Rubber%20Tech%20Investments%2C%20I%20would%20like%20to%20request%20a%20quote."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full py-4 sm:py-5 rounded-xl bg-gradient-to-r from-brand-green to-brand-blue text-black font-bold tracking-wider uppercase shadow-[0_0_20px_rgba(57,255,20,0.4)] text-base sm:text-lg"
                >
                  Get Quote
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
