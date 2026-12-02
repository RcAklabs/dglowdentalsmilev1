import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Shield, Send } from 'lucide-react';

export function Contactanos() {
  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <section className="px-6 lg:px-8 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-purple-700 font-headline font-bold uppercase tracking-widest text-xs mb-4 block">Hablemos</span>
          <h1 className="text-4xl md:text-6xl font-headline font-extrabold text-gray-900 tracking-tight mb-6">Estamos aquí para <span className="text-primary italic">escucharte</span></h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Déjanos tus datos o visítanos directamente en nuestra clínica. Nuestro equipo de atención al paciente se contactará contigo a la brevedad.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
          {/* Form */}
          <div className="lg:col-span-3 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h3 className="text-2xl font-headline font-bold text-gray-900 mb-8">Envíanos un mensaje</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="nombre" className="block text-sm font-bold text-gray-700">Nombre completo <span className="text-red-500">*</span></label>
                  <input type="text" id="nombre" className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900" placeholder="Ej. Ana Pérez" required />
                </div>
                <div className="space-y-2">
                  <label htmlFor="telefono" className="block text-sm font-bold text-gray-700">Teléfono celular <span className="text-red-500">*</span></label>
                  <input type="tel" id="telefono" className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900" placeholder="+593 9..." required />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-bold text-gray-700">Correo electrónico <span className="text-red-500">*</span></label>
                <input type="email" id="email" className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900" placeholder="ana@ejemplo.com" required />
              </div>

              <div className="space-y-2">
                <label htmlFor="motivo" className="block text-sm font-bold text-gray-700">Motivo de consulta <span className="text-red-500">*</span></label>
                <select id="motivo" className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 appearance-none" required>
                  <option value="" disabled selected>Selecciona una opción</option>
                  <option value="estetica">Tratamiento Estético</option>
                  <option value="urgencia">Urgencia</option>
                  <option value="general">Consulta General</option>
                  <option value="ortodoncia">Ortodoncia</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="mensaje" className="block text-sm font-bold text-gray-700">Mensaje adicional (opcional)</label>
                <textarea id="mensaje" rows={4} className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 resize-none" placeholder="Cuéntanos más sobre lo que necesitas..."></textarea>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <input type="checkbox" id="privacidad" className="mt-1 w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary" required />
                <label htmlFor="privacidad" className="text-sm text-gray-600 leading-relaxed">
                  Acepto la política de privacidad y el tratamiento de mis datos personales para ser contactado.
                </label>
              </div>

              <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-headline font-bold hover:bg-emerald-800 transition-colors flex items-center justify-center gap-2 mt-4 text-lg">
                <Shield className="w-5 h-5" />
                Enviar Mensaje Seguro
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
              <h4 className="font-headline font-bold text-xl text-gray-900 mb-6 flex items-center gap-3">
                <MapPin className="text-primary w-6 h-6" /> Encuéntranos
              </h4>
              <p className="text-gray-600 font-medium mb-2">Centro Médico Vitalia, Piso 4, Consultorio 402.</p>
              <p className="text-gray-600 mb-6">Av. Amazonas N36-152 y Corea.<br/>Quito, Ecuador.</p>
              
              <div className="h-48 rounded-xl overflow-hidden bg-gray-200 mb-6">
                 {/* Placeholder for map */}
                 <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7915570222055!2d-78.4851214!3d-0.180293!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMTAnNDkuMSJTIDc4wrAyOScwNi40Ilc!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  title="Ubicación"
                ></iframe>
              </div>
              <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="text-primary font-bold text-sm hover:underline flex items-center gap-2">
                Abrir en Google Maps <Send className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-gradient-signature p-8 rounded-[2rem] shadow-lg text-white">
              <h4 className="font-headline font-bold text-xl mb-6 flex items-center gap-3">
                <Clock className="text-white/80 w-6 h-6" /> Horarios de Atención
              </h4>
              <ul className="space-y-4 font-medium">
                <li className="flex justify-between border-b border-white/20 pb-3">
                  <span className="text-white/90">Lunes a Viernes</span>
                  <span>09:00 - 18:00</span>
                </li>
                <li className="flex justify-between border-b border-white/20 pb-3">
                  <span className="text-white/90">Sábados</span>
                  <span>09:00 - 13:00</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-white/90">Domingos y Feriados</span>
                  <span className="text-purple-200">Cerrado</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
              <h4 className="font-headline font-bold text-xl text-gray-900 mb-6">Contacto Directo</h4>
              <ul className="space-y-4 text-gray-600 font-medium mb-8">
                <li className="flex items-center gap-3"><Phone className="text-primary w-5 h-5" /> +593 9 9999 9999</li>
                <li className="flex items-center gap-3"><Mail className="text-primary w-5 h-5" /> citas@tatianacampana.com</li>
              </ul>
              
              <h4 className="font-headline font-bold text-xl text-gray-900 mb-4">Síguenos</h4>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-600 hover:bg-purple-100 hover:text-purple-700 transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-700 transition-colors">
                  <Facebook className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
