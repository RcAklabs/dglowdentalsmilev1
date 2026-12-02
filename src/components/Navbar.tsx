import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Nosotros', path: '/nosotros' },
  { name: 'Servicios', path: '/servicios' },
  { name: 'Tratamientos', path: '/tratamientos' },
  { name: 'Planes', path: '/planes' },
  { name: 'Responsabilidad Social', path: '/responsabilidad-social' },
  { name: 'Contáctanos', path: '/contactanos' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm transition-colors duration-300">
      <nav className="flex justify-between items-center px-6 lg:px-8 py-4 max-w-7xl mx-auto">
        <Link to="/" className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-emerald-700 to-emerald-500 font-headline tracking-tight">
          Tatiana Campaña
        </Link>
        
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 font-headline font-semibold tracking-tight text-sm">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`hover:text-primary transition-colors ${isActive ? 'text-primary border-b-2 border-primary pb-1' : 'text-gray-600'}`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
        
        <div className="hidden lg:flex items-center">
          <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="bg-gradient-signature text-white px-6 py-2.5 rounded-lg font-headline font-semibold hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center gap-2">
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
        </div>

        <button className="lg:hidden text-gray-700" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white px-6 py-4 shadow-lg flex flex-col gap-4 max-h-[80vh] overflow-y-auto border-t border-gray-100">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block py-2 ${isActive ? 'text-primary font-bold' : 'text-gray-600 font-medium'}`}
              >
                {link.name}
              </Link>
            );
          })}
          <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="bg-gradient-signature text-white px-6 py-3 rounded-lg font-headline font-semibold flex items-center justify-center gap-2 mt-2 text-center">
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
