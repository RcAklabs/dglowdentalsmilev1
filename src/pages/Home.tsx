import { Link } from 'react-router-dom';
import { Calendar, Phone, MessageCircle, ShieldCheck, Cpu, Heart, CheckCircle, Star } from 'lucide-react';
import { motion } from 'motion/react';

export function Home() {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-surface">
        <div className="absolute inset-0 z-0 lg:w-3/5 lg:right-0 lg:left-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 lg:via-surface/50 to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Clínica Dental" 
            className="w-full h-full object-cover object-right"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-20 w-full pt-12 pb-24">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs tracking-wider mb-6 uppercase"
            >
              Odontología de Élite
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 leading-[1.1]"
            >
              Recupera tu <span className="text-gradient-signature">sonrisa</span> con expertos
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-sans text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-lg"
            >
              Combinamos precisión clínica y calidez humana para transformar tu salud dental en una experiencia de bienestar integral.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="bg-gradient-signature text-white font-headline font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:opacity-95 active:scale-95 transition-all flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5" />
                Agenda tu cita
              </a>
              <Link to="/tratamientos" className="bg-white border border-gray-200 text-gray-700 font-headline font-semibold px-8 py-4 rounded-xl hover:bg-gray-50 transition-all text-center">
                Ver tratamientos
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-gray-900 mb-4">Servicios Especializados</h2>
              <p className="text-gray-600 text-lg">Soluciones avanzadas diseñadas para cada etapa de tu salud bucodental.</p>
            </div>
            <div className="hidden md:block">
              <div className="w-24 h-1.5 bg-primary rounded-full"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'General', desc: 'Cuidado preventivo integral y limpiezas profundas para mantener tu base saludable.' },
              { title: 'Ortodoncia', desc: 'Alineación perfecta con técnicas modernas y discretas para todas las edades.' },
              { title: 'Periodoncia', desc: 'Tratamientos especializados para la salud de tus encías y soporte dental.' },
              { title: 'Implantología', desc: 'Restauración permanente de piezas dentales con tecnología de titanio.' },
              { title: 'Endodoncia', desc: 'Salvando tus dientes naturales mediante tratamientos de conducto indoloros.' },
              { title: 'Rehabilitación', desc: 'Devolvemos la función y estética total a tu boca con prótesis de calidad.' }
            ].map((srv, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                <div className="w-14 h-14 rounded-xl bg-emerald-50 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="font-headline text-xl font-bold mb-3 text-gray-900">{srv.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{srv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-square rounded-[2rem] overflow-hidden relative z-10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Dentista trabajando" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-purple-100 rounded-3xl -z-10"></div>
              <div className="absolute -top-8 -left-8 w-48 h-48 bg-emerald-100 rounded-full -z-10"></div>
            </div>
            
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-gray-900 mb-12">Por qué elegirnos</h2>
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
                    <ShieldCheck className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-headline text-xl font-bold mb-2 text-gray-900">Expertise Clínica</h4>
                    <p className="text-gray-600 leading-relaxed">Contamos con especialistas certificados internacionalmente en cada rama de la odontología.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
                    <Cpu className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-headline text-xl font-bold mb-2 text-gray-900">Tecnología de Punta</h4>
                    <p className="text-gray-600 leading-relaxed">Equipos de diagnóstico digital 3D y láser para procedimientos más rápidos y precisos.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
                    <Heart className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-headline text-xl font-bold mb-2 text-gray-900">Confort Absoluto</h4>
                    <p className="text-gray-600 leading-relaxed">Un ambiente diseñado para tu relajación, eliminando el estrés de la consulta dental.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Plan */}
      <section className="py-24 bg-gray-50 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-gray-100 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <span className="text-purple-600 font-bold text-xs tracking-widest uppercase mb-4 block">Oferta Exclusiva</span>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-gray-900 mb-6">Planes Integrales y Especialidades</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">Diseñamos paquetes personalizados que se adaptan a tus necesidades y presupuesto, sin comprometer la calidad.</p>
              <Link to="/planes" className="bg-purple-600 text-white font-headline font-bold px-8 py-4 rounded-xl shadow-lg hover:bg-purple-700 transition-colors inline-block">
                Explorar Planes
              </Link>
            </div>
            
            <div className="w-full md:w-80 shrink-0">
              <div className="bg-emerald-50 rounded-2xl p-8 border-2 border-emerald-100">
                <div className="text-primary font-bold text-lg mb-2">Plan Familiar</div>
                <div className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">30% <span className="text-lg font-medium text-gray-500">OFF</span></div>
                <ul className="space-y-3 text-gray-700 text-sm">
                  <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary shrink-0" /> Diagnóstico inicial</li>
                  <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary shrink-0" /> Profilaxis semestral</li>
                  <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary shrink-0" /> Radiografía periapical</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">Lo que dicen nuestros pacientes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "María Fernández", role: "Paciente de Implantología", text: "La atención de la Dra. Tatiana es excepcional. Me realicé un implante y el proceso fue totalmente indoloro y con resultados perfectos." },
              { name: "Ricardo Santos", role: "Paciente de Ortodoncia", text: "El mejor centro de ortodoncia en el que he estado. Tecnología de vanguardia y un equipo humano que te hace sentir en casa." },
              { name: "Elena Ruiz", role: "Beneficiaria Social", text: "Gracias a su programa de responsabilidad social, mi hija recibió el tratamiento que necesitaba. Estamos eternamente agradecidos." }
            ].map((t, i) => (
              <div key={i} className="bg-gray-50 p-8 rounded-3xl">
                <div className="flex gap-1 text-yellow-400 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-gray-700 font-sans italic mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                     {/* Placeholder avatars */}
                     <div className="w-full h-full bg-emerald-200"></div>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-signature relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-white mb-8">¿Listo para transformar tu sonrisa?</h2>
          <p className="text-emerald-50 text-xl mb-12 leading-relaxed">Estamos a un mensaje de distancia. Contáctanos hoy y recibe una valoración inicial especializada.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:+1234567890" className="bg-white text-primary font-headline font-bold px-10 py-4 rounded-xl shadow-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-3">
              <Phone className="w-5 h-5" />
              Llamar ahora
            </a>
            <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="bg-emerald-800 text-white border border-emerald-700 font-headline font-bold px-10 py-4 rounded-xl shadow-xl hover:bg-emerald-900 transition-all flex items-center justify-center gap-3">
              <MessageCircle className="w-5 h-5" />
              WhatsApp Directo
            </a>
          </div>
        </div>
        
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -ml-48 -mb-48 pointer-events-none"></div>
      </section>
    </div>
  );
}
