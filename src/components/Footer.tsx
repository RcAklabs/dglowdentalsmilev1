import { MapPin, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="w-full py-12 px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto font-sans text-sm">
        <div className="space-y-4">
          <div className="text-lg font-bold text-slate-900 font-headline">Tatiana Campaña</div>
          <p className="text-slate-500 leading-relaxed">
            Odontología Especializada de alto nivel en Quito, Ecuador. Transformando vidas a través de la excelencia dental y un enfoque humano.
          </p>
        </div>
        
        <div>
          <div className="font-headline font-bold text-emerald-700 mb-4 tracking-wide uppercase text-xs">Navegación</div>
          <ul className="space-y-3">
            <li><Link to="/nosotros" className="text-slate-500 hover:text-primary transition-colors">Nosotros</Link></li>
            <li><Link to="/servicios" className="text-slate-500 hover:text-primary transition-colors">Servicios</Link></li>
            <li><Link to="/responsabilidad-social" className="text-slate-500 hover:text-primary transition-colors">Responsabilidad Social</Link></li>
            <li><Link to="/planes" className="text-slate-500 hover:text-primary transition-colors">Planes</Link></li>
          </ul>
        </div>
        
        <div>
          <div className="font-headline font-bold text-emerald-700 mb-4 tracking-wide uppercase text-xs">Contacto</div>
          <ul className="space-y-3 text-slate-500">
            <li className="flex items-start gap-3"><MapPin className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600" /> Av. Amazonas y República, Quito, Ecuador</li>
            <li className="flex items-center gap-3"><Mail className="w-4 h-4 shrink-0 text-emerald-600" /> contacto@tatianacampana.com</li>
            <li className="flex items-center gap-3"><Phone className="w-4 h-4 shrink-0 text-emerald-600" /> +593 9 9999 9999</li>
          </ul>
        </div>
        
        <div>
          <div className="font-headline font-bold text-emerald-700 mb-4 tracking-wide uppercase text-xs">Horarios</div>
          <ul className="space-y-3 text-slate-500">
            <li className="flex justify-between border-b border-slate-200 pb-2"><span>Lunes - Viernes:</span> <span>09:00 - 18:00</span></li>
            <li className="flex justify-between"><span>Sábados:</span> <span>09:00 - 13:00</span></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-200 text-center text-slate-400 text-xs">
        © {new Date().getFullYear()} Tatiana Campaña Odontología Especializada. Todos los derechos reservados.
      </div>
    </footer>
  );
}
