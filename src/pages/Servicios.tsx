import { ArrowRight, Sparkles, PlusCircle, Activity, Smile, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Servicios() {
  const servicios = [
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: 'Odontología General',
      desc: 'Prevención y cuidado integral para mantener la salud de tus piezas dentales y encías mediante diagnósticos precisos.',
      link: '/tratamientos'
    },
    {
      icon: <Smile className="w-8 h-8" />,
      title: 'Ortodoncia',
      desc: 'Alineación perfecta y funcional. Brackets y alineadores invisibles diseñados para corregir tu mordida y estética facial.',
      link: '/tratamientos'
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: 'Periodoncia',
      desc: 'Tratamientos especializados para las encías y los tejidos de soporte, garantizando la estabilidad de tu sonrisa.',
      link: '/tratamientos'
    },
    {
      icon: <PlusCircle className="w-8 h-8" />,
      title: 'Implantología',
      desc: 'Recupera la funcionalidad y estética perdida. Implantes de alta gama con tecnología de integración ósea avanzada para un resultado natural y duradero.',
      link: '/tratamientos',
      colSpan: 2,
      img: 'https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: 'Endodoncia',
      desc: 'Salvamos tus piezas dentales mediante tratamientos de conducto indoloros y precisos, eliminando infecciones y dolor.',
      link: '/tratamientos'
    }
  ];

  return (
    <div className="w-full pb-20">
      {/* Hero */}
      <section className="px-6 lg:px-8 py-16 md:py-24 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs tracking-wider uppercase mb-6">
              Excelencia Clínica
            </span>
            <h1 className="text-4xl md:text-6xl font-headline font-extrabold text-gray-900 leading-[1.1] mb-6">
              Servicios <span className="text-primary">Especializados</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-10 max-w-xl">
              Fusionamos la precisión técnica de la odontología moderna con un enfoque artístico y personalizado para transformar cada sonrisa en una obra maestra de salud y estética.
            </p>
          </div>
          <div className="md:w-1/2 relative w-full">
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Clínica" 
                className="w-full h-full object-cover" 
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl max-w-[200px]">
              <p className="text-purple-700 font-headline font-bold text-3xl">99%</p>
              <p className="text-xs text-gray-500 font-medium mt-1">Satisfacción garantizada en tratamientos estéticos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 lg:px-8 py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-gray-900 mb-4">Nuestras Especialidades</h2>
            <div className="h-1.5 w-20 bg-primary mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicios.map((srv, idx) => (
              <div 
                key={idx} 
                className={`bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col justify-between ${srv.colSpan === 2 ? 'md:col-span-2' : ''}`}
              >
                {srv.colSpan === 2 ? (
                  <div className="flex flex-col md:flex-row gap-8 h-full">
                    <div className="md:w-1/2 flex flex-col justify-between">
                      <div>
                        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-primary flex items-center justify-center mb-6">
                          {srv.icon}
                        </div>
                        <h3 className="text-2xl font-headline font-bold text-gray-900 mb-4">{srv.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6">{srv.desc}</p>
                      </div>
                      <Link to={srv.link} className="flex items-center text-primary font-bold text-sm hover:gap-2 transition-all w-max">
                        Ver detalles del tratamiento <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </div>
                    <div className="md:w-1/2 rounded-2xl overflow-hidden min-h-[200px]">
                      <img src={srv.img} alt={srv.title} className="w-full h-full object-cover" />
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-primary flex items-center justify-center mb-6">
                        {srv.icon}
                      </div>
                      <h3 className="text-2xl font-headline font-bold text-gray-900 mb-4">{srv.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-6">{srv.desc}</p>
                    </div>
                    <Link to={srv.link} className="flex items-center text-primary font-bold text-sm hover:gap-2 transition-all w-max">
                      Ver detalles del tratamiento <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </>
                )}
              </div>
            ))}
            
            {/* Featured Full Width */}
            <div className="md:col-span-3 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-12 items-center hover:shadow-lg transition-all duration-300">
              <div className="md:w-1/3">
                <div className="w-16 h-16 rounded-2xl bg-gradient-signature text-white flex items-center justify-center mb-6">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-headline font-bold text-gray-900 mb-4">Rehabilitación Dental</h3>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Diseño de sonrisa digital y reconstrucción total. Devolvemos la armonía estética y funcional a casos complejos con materiales biocompatibles de última generación.
                </p>
                <div className="flex flex-col gap-4">
                  <Link to="/tratamientos" className="bg-gradient-signature text-white px-8 py-4 rounded-xl font-headline font-bold text-center hover:shadow-lg transition-all active:scale-95">
                    Ver detalles del tratamiento
                  </Link>
                  <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-headline font-bold text-center hover:bg-gray-50 transition-all">
                    Agendar por WhatsApp
                  </a>
                </div>
              </div>
              <div className="md:w-2/3 grid grid-cols-2 gap-4 h-80 w-full">
                <img src="https://images.unsplash.com/photo-1590664216122-f947fc0eb997?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Sonrisa" className="w-full h-full object-cover rounded-2xl" />
                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Scan" className="w-full h-full object-cover rounded-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-8 py-24">
        <div className="max-w-5xl mx-auto bg-gray-50 rounded-[3rem] p-12 text-center relative overflow-hidden border border-gray-100 shadow-sm">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100/50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-headline font-extrabold text-gray-900 mb-6 tracking-tight">¿Listo para transformar tu sonrisa?</h2>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Nuestro equipo de especialistas está listo para brindarte la atención que mereces. Agenda tu valoración hoy mismo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="bg-gradient-signature text-white px-10 py-4 rounded-xl font-headline font-bold text-lg hover:opacity-90 active:scale-95 transition-all shadow-xl">
                Solicitar Cita Ahora
              </a>
              <Link to="/planes" className="border-2 border-gray-200 text-gray-700 px-10 py-4 rounded-xl font-headline font-bold text-lg hover:bg-white transition-all bg-white/50">
                Ver Planes de Pago
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
