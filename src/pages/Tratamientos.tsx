import { Heart, ShieldCheck, Clock, ChevronDown, MessageCircle } from 'lucide-react';
import { useState } from 'react';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white mb-4">
      <button 
        className="w-full flex items-center justify-between p-6 text-left font-headline font-bold text-gray-900 focus:outline-none hover:bg-gray-50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg">{question}</span>
        <ChevronDown className={`w-5 h-5 text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div 
        className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}
      >
        <div className="p-6 pt-0 text-gray-600">
          {answer}
        </div>
      </div>
    </div>
  );
};

export function Tratamientos() {
  const tratamientos = [
    {
      title: 'Limpieza Profunda',
      desc: 'Eliminación de sarro y placa bacteriana mediante tecnología ultrasónica para prevenir enfermedades gingivales y caries.',
      tech: 'Técnicas mínimamente invasivas'
    },
    {
      title: 'Alineadores Invisibles',
      desc: 'Ortodoncia estética de alta precisión sin brackets. Cómoda, removible y prácticamente imperceptible para tu día a día.',
      tech: 'Planificación digital 3D'
    },
    {
      title: 'Diseño de Sonrisa',
      desc: 'Transformación estética personalizada utilizando carillas de porcelana o resina para lograr armonía facial y dental.',
      tech: 'Simulación previa al tratamiento',
      isHot: true
    },
    {
      title: 'Implantes Dentales',
      desc: 'Restauración de piezas perdidas con materiales biocompatibles de alta durabilidad, devolviendo funcionalidad y estética.',
      tech: 'Cirugía guiada por computadora'
    },
    {
      title: 'Endodoncia',
      desc: 'Tratamiento de conductos especializado para salvar dientes afectados por infecciones profundas o traumas severos.',
      tech: 'Microscopía dental avanzada'
    },
    {
      title: 'Blanqueamiento',
      desc: 'Procedimientos láser y ambulatorios para aclarar el tono de tus dientes de forma segura, rápida y duradera.',
      tech: 'Control de sensibilidad'
    }
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative bg-primary overflow-hidden h-[450px] md:h-[500px]">
        <img 
          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Clínica" 
          className="absolute inset-0 w-full h-full object-cover opacity-30" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/50 mix-blend-multiply"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-6xl font-headline font-extrabold text-white mb-6 tracking-tight max-w-2xl leading-tight">
            Tratamientos Especializados
          </h1>
          <p className="text-emerald-50 text-xl font-medium max-w-xl leading-relaxed">
            El primer paso para recuperar la confianza de tu sonrisa y garantizar tu salud bucal integral.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto text-center px-6">
          <p className="text-purple-700 uppercase tracking-widest text-xs font-bold mb-4">Excelencia Clínica</p>
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-gray-900 mb-8 leading-tight">
            Más que tratar síntomas, cuidamos de tu bienestar a través de una odontología humana y tecnológica.
          </h2>
          <a href="#procedimientos" className="inline-block bg-primary text-white px-8 py-4 rounded-xl font-headline font-bold hover:bg-emerald-800 transition-colors shadow-lg">
            Conoce nuestros procedimientos
          </a>
        </div>
      </section>

      {/* Grid */}
      <section id="procedimientos" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tratamientos.map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden flex flex-col h-full">
                <div className="mb-6 flex justify-between items-start">
                  <span className="bg-emerald-50 text-primary text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">Financiamiento Disponible</span>
                  {t.isHot && (
                    <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="bg-[#25D366] text-white p-2.5 rounded-full hover:scale-110 transition-transform shadow-md">
                      <MessageCircle className="w-5 h-5" />
                    </a>
                  )}
                </div>
                <h3 className="text-2xl font-headline font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">{t.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-8 flex-grow">{t.desc}</p>
                <div className="pt-6 border-t border-gray-100 mt-auto">
                  <span className="text-sm text-gray-400 font-medium">{t.tech}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valoración */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <p className="text-primary font-bold mb-4 uppercase tracking-wider text-xs">Consulta de Valoración</p>
              <h2 className="text-3xl md:text-5xl font-headline font-bold text-gray-900 mb-6 leading-[1.1] tracking-tight">Tu primera visita: el inicio de un cambio real</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Entendemos que cada paciente es único. No solo revisamos tus dientes; analizamos tu salud integral, tus hábitos y tus expectativas de vida para ofrecerte soluciones que perduren.
              </p>
              
              <div className="space-y-6 mb-8">
                <h4 className="font-headline font-bold text-gray-900 text-xl">Identificamos y tratamos:</h4>
                <ul className="grid grid-cols-2 gap-x-6 gap-y-4 text-gray-700">
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-primary rounded-full shrink-0"></span> Sensibilidad dental</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-primary rounded-full shrink-0"></span> Sangrado de encías</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-primary rounded-full shrink-0"></span> Malposición dental</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-primary rounded-full shrink-0"></span> Pérdida de piezas</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-primary rounded-full shrink-0"></span> Manchas superficiales</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-primary rounded-full shrink-0"></span> Dolor articular (ATM)</li>
                </ul>
              </div>
              <p className="text-sm text-gray-500 italic">
                * Se realizarán estudios radiográficos y escaneos intraorales según sea necesario para un diagnóstico preciso.
              </p>
            </div>
            
            <div className="w-full lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-50 rounded-full -z-10 blur-xl"></div>
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5] bg-gray-100">
                <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Consulta" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-purple-50 rounded-full -z-10 blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-emerald-50 p-12 rounded-3xl text-center shadow-sm border border-emerald-100">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                <Heart className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-headline font-bold text-gray-900 mb-4 tracking-tight">Cuidado Preventivo Continuo</h3>
              <p className="text-gray-600 leading-relaxed">Te orientamos en una rutina personalizada de higiene para mantener los resultados clínicos en la comodidad de tu hogar.</p>
            </div>
            <div className="bg-primary p-12 rounded-3xl text-center shadow-lg transform md:-translate-y-4">
              <div className="w-20 h-20 bg-emerald-800 rounded-2xl flex items-center justify-center mx-auto mb-8">
                <ShieldCheck className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-headline font-bold text-white mb-4 tracking-tight">Seguridad y Precisión</h3>
              <p className="text-emerald-100 leading-relaxed">Cada plan terapéutico es diseñado individualmente con las tecnologías más avanzadas del mercado para garantizar éxito total.</p>
            </div>
            <div className="bg-emerald-50 p-12 rounded-3xl text-center shadow-sm border border-emerald-100">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                <Clock className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-headline font-bold text-gray-900 mb-4 tracking-tight">Eficiencia Clínica</h3>
              <p className="text-gray-600 leading-relaxed">Optimizamos cada minuto de tu consulta. Resultados visibles en menos tiempo gracias a nuestros flujos digitales.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-headline font-extrabold text-center text-gray-900 mb-16 tracking-tight">Preguntas Frecuentes (FAQ)</h2>
          <div className="space-y-4">
            <FAQItem 
              question="¿Cuánto dura una consulta de valoración?" 
              answer="La consulta inicial suele durar entre 45 y 60 minutos, permitiéndonos realizar un diagnóstico completo y explicarte detalladamente tu plan de tratamiento."
            />
            <FAQItem 
              question="¿Ofrecen facilidades de pago para tratamientos largos?" 
              answer="Sí, contamos con opciones de financiamiento directo y convenios con tarjetas de crédito para que el costo no sea un impedimento para tu salud."
            />
            <FAQItem 
              question="¿Es posible tratar varias molestias en una misma cita?" 
              answer="Absolutamente. Nuestros especialistas trabajan de forma coordinada para maximizar tus visitas y reducir el número de traslados a la clínica."
            />
          </div>
          
          <div className="mt-20 text-center">
            <p className="text-gray-600 mb-6 font-medium">¿Listo para transformar tu salud dental?</p>
            <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-gradient-signature text-white px-10 py-4 rounded-xl font-headline font-bold hover:opacity-90 transition-all shadow-xl active:scale-95 text-lg">
              <MessageCircle className="w-6 h-6" />
              Agendar Cita vía WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
