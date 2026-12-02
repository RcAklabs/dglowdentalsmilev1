import { CheckCircle, Target, Eye, Heart, Microscope, MonitorCheck, ShieldCheck } from 'lucide-react';

export function Nosotros() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-20 md:py-28 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8">
            <span className="text-purple-700 font-bold uppercase tracking-widest text-xs">Nuestra Historia</span>
            <h1 className="text-4xl md:text-6xl font-headline font-extrabold tracking-tight text-gray-900 leading-[1.1]">
              Redefiniendo la <span className="text-primary">Excelencia Dental</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Fundada por la Dra. Tatiana Campaña, nuestra clínica nació de una visión simple pero poderosa: transformar la odontología tradicional en un "Atelier Clínico". Donde la precisión técnica se encuentra con la calidez humana, creando sonrisas que son verdaderas obras de arte.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full border border-gray-100">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-gray-700">15+ Años de Experiencia</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full border border-gray-100">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-gray-700">Certificación Internacional</span>
              </div>
            </div>
          </div>
          
          <div className="relative mt-12 lg:mt-0">
            <div className="rounded-3xl overflow-hidden shadow-2xl relative z-10 aspect-[4/5] lg:aspect-auto">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Clínica y equipo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 bg-primary p-8 rounded-3xl shadow-xl z-20 max-w-xs">
              <p className="text-white font-headline font-bold text-2xl md:text-3xl italic leading-tight">
                "La sonrisa es el alma del rostro"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Bento */}
      <section className="bg-gray-50 py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-gray-900">Filosofía de Cuidado</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Misión */}
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 mb-8 flex items-center justify-center">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-headline font-bold mb-4 text-gray-900">Misión</h3>
              <p className="text-gray-600 leading-relaxed">
                Brindar atención odontológica especializada con los más altos estándares de calidad, utilizando tecnología de vanguardia y un enfoque humano centrado en el bienestar integral del paciente.
              </p>
            </div>
            
            {/* Visión */}
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 mb-8 flex items-center justify-center">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-headline font-bold mb-4 text-gray-900">Visión</h3>
              <p className="text-gray-600 leading-relaxed">
                Ser reconocidos como el centro de referencia en odontología estética y restauradora a nivel nacional, inspirando confianza a través de resultados clínicos excepcionales.
              </p>
            </div>
            
            {/* Valores */}
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 mb-8 flex items-center justify-center">
                <Heart className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-headline font-bold mb-4 text-gray-900">Valores</h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary"></span> Integridad Ética</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary"></span> Empatía Clínica</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary"></span> Innovación Constante</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary"></span> Excelencia Técnica</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-purple-700 font-bold tracking-widest text-xs uppercase block mb-4">Nuestros Expertos</span>
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-gray-900">Mentes Maestras Detrás de tu Sonrisa</h2>
          </div>
          <p className="text-gray-600 max-w-sm md:text-right">
            Un equipo multidisciplinario dedicado a la precisión y el arte de la salud bucal.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { name: 'Dra. Tatiana Campaña', role: 'Directora Clínica & Rehabilitación Oral' },
            { name: 'Dr. Roberto Méndez', role: 'Cirujano Maxilofacial' },
            { name: 'Dra. Lucía Paredes', role: 'Especialista en Ortodoncia' },
            { name: 'Dr. Carlos Ruiz', role: 'Endodoncia Microscópica' },
          ].map((doc, idx) => (
            <div key={idx} className="group">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl mb-6 bg-gray-100">
                <img 
                  src={`https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&grayscale=true`} 
                  alt={doc.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <h4 className="text-xl font-headline font-bold text-gray-900 mb-1">{doc.name}</h4>
              <p className="text-primary font-medium text-sm">{doc.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Section */}
      <section className="bg-gray-50 py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-gray-900 leading-tight">
              Tecnología que Inspira <span className="text-primary">Tranquilidad</span>
            </h2>
            <p className="text-gray-600 text-lg">
              No solo invertimos en talento humano, sino también en las herramientas que garantizan diagnósticos precisos y tratamientos mínimamente invasivos.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                <MonitorCheck className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Escáner Intraoral 3D</h4>
                  <p className="text-sm text-gray-600">Adiós a los moldes incómodos. Precisión digital en segundos.</p>
                </div>
              </div>
              <div className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                <Microscope className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Microscopía Clínica</h4>
                  <p className="text-sm text-gray-600">Máximo detalle para tratamientos de endodoncia ultra-precisos.</p>
                </div>
              </div>
              <div className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                <ShieldCheck className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Protocolos Gold Standard</h4>
                  <p className="text-sm text-gray-600">Certificaciones internacionales en esterilización y bioseguridad.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 h-full">
            <div className="space-y-4 pt-12">
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Tech" className="rounded-2xl w-full h-64 object-cover shadow-lg" />
              <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Tech" className="rounded-2xl w-full h-48 object-cover shadow-lg" />
            </div>
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Tech" className="rounded-2xl w-full h-48 object-cover shadow-lg" />
              <img src="https://images.unsplash.com/photo-1527613426441-4da17471b66d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Tech" className="rounded-2xl w-full h-64 object-cover shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Chips */}
      <section className="py-12 border-t border-gray-200">
        <div className="flex flex-wrap justify-center gap-4 px-6">
          {['Estética Dental', 'Implantología', 'Periodoncia', 'Rehabilitación', 'Odontopediatría'].map((chip, i) => (
            <span key={i} className="px-6 py-2.5 rounded-full bg-emerald-50 text-emerald-800 text-sm font-bold tracking-wide">
              {chip}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
