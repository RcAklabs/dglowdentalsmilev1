import { User, Users, CheckCircle, Sparkles, Building2, Calendar, FileText, MessageCircle } from 'lucide-react';

export function Planes() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="px-6 py-20 md:py-28 text-center max-w-4xl mx-auto">
        <span className="text-purple-700 font-headline font-bold uppercase tracking-widest text-xs mb-4 block">Inversión en tu Sonrisa</span>
        <h1 className="text-4xl md:text-6xl font-headline font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-8">
          Planes Diseñados para tu <span className="text-primary italic">Bienestar</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Descubre una experiencia odontológica exclusiva con beneficios diseñados para proteger tu salud bucal y realzar tu estética natural.
        </p>
      </section>

      {/* Planes Integrales */}
      <section className="px-6 lg:px-8 py-16 max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-headline font-bold text-gray-900 mb-4">Planes Integrales</h2>
          <div className="h-1.5 w-20 bg-primary rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Individual Plan */}
          <div className="bg-white p-10 md:p-12 rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow relative overflow-hidden group border border-gray-100 flex flex-col h-full">
            <div className="flex justify-between items-start mb-10">
              <div>
                <h3 className="text-3xl font-headline font-bold mb-3 text-gray-900">Integral Individual</h3>
                <p className="text-gray-500 font-medium">Cuidado preventivo y restaurativo personal.</p>
              </div>
              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center shrink-0">
                <User className="w-7 h-7 text-gray-700" />
              </div>
            </div>
            
            <ul className="space-y-5 mb-12 text-gray-700 flex-grow">
              <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                <span className="font-medium">2 Limpiezas Profundas al año</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                <span className="font-medium">Radiografías periapicales ilimitadas</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                <span className="font-medium">20% de ahorro en operatoria básica</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                <span className="font-medium">Atención de urgencia prioritaria</span>
              </li>
            </ul>
            
            <button className="w-full py-4 rounded-xl border-2 border-primary text-primary font-headline font-bold hover:bg-emerald-50 transition-colors text-lg">
              Solicitar Info
            </button>
          </div>
          
          {/* Family Plan */}
          <div className="bg-gray-50 p-10 md:p-12 rounded-[2rem] relative overflow-hidden group border-2 border-primary shadow-sm hover:shadow-xl transition-shadow flex flex-col h-full">
            <div className="absolute top-0 right-0 bg-primary text-white px-6 py-2 rounded-bl-2xl text-xs font-bold uppercase tracking-wider">
              Más Popular
            </div>
            <div className="flex justify-between items-start mb-10">
              <div>
                <h3 className="text-3xl font-headline font-bold mb-3 text-gray-900">Integral Familiar</h3>
                <p className="text-gray-500 font-medium">Protección total para hasta 4 miembros.</p>
              </div>
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center shrink-0">
                <Users className="w-7 h-7 text-primary" />
              </div>
            </div>
            
            <ul className="space-y-5 mb-12 text-gray-700 flex-grow">
              <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                <span className="font-medium">Beneficios del plan individual x4</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                <span className="font-medium">Consultas de odontopediatría incluidas</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                <span className="font-medium">30% de ahorro en sellantes y flúor</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                <span className="font-medium">Valor preferencial por miembro adicional</span>
              </li>
            </ul>
            
            <button className="w-full py-4 rounded-xl bg-gradient-signature text-white font-headline font-bold hover:opacity-95 shadow-lg active:scale-95 transition-all text-lg">
              Solicitar Info
            </button>
          </div>
        </div>
      </section>

      {/* Planes Especialidad */}
      <section className="bg-gray-50 px-6 lg:px-8 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-headline font-extrabold text-gray-900 mb-6 tracking-tight">Planes de Especialidad</h2>
            <p className="text-gray-600 text-lg max-w-xl mx-auto">Eleva tu estética dental con nuestros protocolos exclusivos de alta gama.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Glow Ortodoncia */}
            <div className="lg:col-span-1 bg-white p-10 rounded-[2rem] flex flex-col justify-between border border-gray-100 shadow-sm">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 mb-8 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-headline font-bold text-gray-900 mb-4">Glow Ortodoncia</h3>
                <p className="text-gray-500 mb-8 leading-relaxed font-medium">Diseño de sonrisa funcional con brackets cerámicos o alineadores invisibles.</p>
                <ul className="space-y-4 text-gray-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" /> 
                    <span>Estudios iniciales incluidos</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" /> 
                    <span>Controles mensuales sin costo adicional</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" /> 
                    <span>Blanqueamiento post-tratamiento</span>
                  </li>
                </ul>
              </div>
              <button className="mt-10 bg-gray-50 text-gray-900 py-4 rounded-xl font-headline font-bold hover:bg-gray-100 transition-colors">
                Personalizar Plan
              </button>
            </div>
            
            {/* Signature Experience */}
            <div className="lg:col-span-2 relative h-96 lg:h-auto rounded-[2rem] overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1590664216122-f947fc0eb997?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Sonrisa Signature" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent p-10 md:p-12 flex flex-col justify-end text-white">
                <span className="bg-purple-600/80 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold w-fit mb-4 uppercase tracking-wider">
                  Signature Experience
                </span>
                <h3 className="text-3xl md:text-4xl font-headline font-bold mb-4">Glow Signature: Alta Estética</h3>
                <p className="max-w-md text-white/90 mb-8 text-lg">
                  Transformación total con carillas de Resina de alta gama o cerámica E-max de precisión digital.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-purple-600 px-8 py-4 rounded-xl font-headline font-bold hover:bg-purple-700 active:scale-95 transition-all text-center">
                    Personalizar Plan
                  </button>
                  <button className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-xl font-headline font-bold border border-white/20 hover:bg-white/20 transition-all text-center">
                    Ver Galería
                  </button>
                </div>
              </div>
            </div>
            
            {/* E-max Info */}
            <div className="lg:col-span-3 bg-white p-10 md:p-12 rounded-[2rem] flex flex-col md:flex-row items-center gap-12 border border-gray-100 shadow-sm">
              <div className="flex-1">
                <h4 className="text-2xl font-headline font-bold text-gray-900 mb-4">Protocolo E-max de Tatiana Campaña</h4>
                <p className="text-gray-600 leading-relaxed text-lg">Utilizamos tecnología CAD/CAM para restauraciones ultra-delgadas que imitan la translucidez natural del diente con máxima durabilidad.</p>
              </div>
              <div className="flex gap-10">
                <div className="text-center">
                  <span className="block text-4xl font-extrabold text-primary mb-2">100%</span>
                  <span className="text-xs uppercase font-bold text-gray-400 tracking-wider">Bio-Compatible</span>
                </div>
                <div className="w-px h-16 bg-gray-200"></div>
                <div className="text-center">
                  <span className="block text-4xl font-extrabold text-primary mb-2">10+</span>
                  <span className="text-xs uppercase font-bold text-gray-400 tracking-wider">Años de Vida</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate */}
      <section className="px-6 lg:px-8 py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-5xl font-headline font-extrabold text-gray-900 mb-8 leading-[1.1] tracking-tight">
              Potencia el Bienestar de tu <span className="text-purple-700 italic">Equipo</span>
            </h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Creamos convenios institucionales a medida con beneficios directos para empleados y familiares, mejorando la salud y la confianza de su capital humano.
            </p>
            <ul className="space-y-8 mb-12">
              <li className="flex items-start gap-6">
                <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center shrink-0">
                  <Building2 className="w-7 h-7 text-gray-700" />
                </div>
                <div>
                  <span className="font-headline font-bold text-xl text-gray-900 block mb-1">Tarifas Corporativas</span>
                  <span className="text-gray-600">Ahorros de hasta el 40% en tratamientos especializados.</span>
                </div>
              </li>
              <li className="flex items-start gap-6">
                <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center shrink-0">
                  <Calendar className="w-7 h-7 text-gray-700" />
                </div>
                <div>
                  <span className="font-headline font-bold text-xl text-gray-900 block mb-1">Jornadas de Diagnóstico</span>
                  <span className="text-gray-600">Charlas y chequeos preventivos en su oficina.</span>
                </div>
              </li>
            </ul>
            <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="bg-gradient-signature text-white px-8 py-4 rounded-xl font-headline font-bold flex items-center justify-center gap-3 hover:opacity-95 shadow-lg active:scale-95 transition-all w-max">
              <MessageCircle className="w-5 h-5" />
              Solicitar información
            </a>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="bg-emerald-50 rounded-[2.5rem] p-6 relative">
              <div className="rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3]">
                <img 
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Equipo Corporativo" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 bg-white p-8 rounded-3xl shadow-xl max-w-sm border border-gray-100">
                <p className="text-gray-600 italic mb-4 leading-relaxed font-medium">"Implementar el plan de Tatiana Campaña aumentó la satisfacción de nuestro equipo notablemente."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                  <span className="font-bold text-sm text-gray-900">HR Manager, Tech Innovations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-8 py-24">
        <div className="max-w-5xl mx-auto bg-gradient-signature rounded-[3rem] p-12 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-40 -mt-40 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full -ml-40 -mb-40 blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-headline font-extrabold mb-6 tracking-tight">¿Listo para transformar tu sonrisa?</h2>
            <p className="text-emerald-50 mb-12 max-w-2xl mx-auto text-xl">
              Hablemos hoy mismo y encontremos el plan perfecto para ti o tu empresa. Atención personalizada garantizada.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="bg-white text-primary px-10 py-4 rounded-xl font-headline font-bold shadow-xl hover:bg-gray-50 active:scale-95 transition-all flex items-center justify-center gap-3 text-lg">
                <MessageCircle className="w-6 h-6" />
                WhatsApp Directo
              </a>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-xl font-headline font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-3 text-lg">
                <FileText className="w-6 h-6" />
                Descargar Tarifario
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
