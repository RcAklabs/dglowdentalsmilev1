import { HeartHandshake, Baby, PersonStanding, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ResponsabilidadSocial() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-gray-50 px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="z-10">
            <span className="inline-block py-1.5 px-4 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-widest mb-6">
              Compromiso con la Comunidad
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-extrabold text-gray-900 leading-[1.1] mb-8 tracking-tight">
              Sonrisas que <span className="text-gradient-signature">Transforman</span> Vidas
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-10 max-w-lg">
              Nuestra labor trasciende el consultorio. Creemos que la salud bucal de calidad es un derecho fundamental y trabajamos para acercarla a quienes más lo necesitan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#impacto" className="bg-gradient-signature text-white px-8 py-4 rounded-xl font-headline font-bold shadow-lg hover:shadow-xl hover:opacity-95 active:scale-95 transition-all text-center">
                Ver Impacto
              </a>
              <a href="#programas" className="bg-white border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-headline font-bold hover:bg-gray-50 transition-all text-center">
                Nuestros Programas
              </a>
            </div>
          </div>
          
          <div className="relative h-[400px] md:h-[500px] lg:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Labor social" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Programas */}
      <section id="programas" className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-headline font-extrabold text-gray-900 mb-6 tracking-tight">Programas Comunitarios</h2>
              <p className="text-gray-600 text-lg leading-relaxed">Iniciativas diseñadas para reducir las brechas de acceso a la salud dental en sectores vulnerables.</p>
            </div>
            <div className="hidden md:block">
              <span className="text-purple-700 font-headline font-bold text-sm tracking-widest uppercase">Especialidades con Propósito</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brigadas */}
            <div className="bg-gray-50 rounded-[2rem] p-10 border border-gray-100 hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mb-8 text-primary">
                <HeartHandshake className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-headline font-bold text-gray-900 mb-4">Brigadas Solidarias</h3>
              <p className="text-gray-600 leading-relaxed mb-8 font-medium">Atención odontológica integral gratuita en zonas periféricas, incluyendo limpiezas, extracciones y restauraciones básicas.</p>
            </div>
            
            {/* Cero Caries */}
            <div className="bg-purple-50 rounded-[2rem] p-10 border border-purple-100 hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-purple-200 rounded-2xl flex items-center justify-center mb-8 text-purple-700">
                <Baby className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-headline font-bold text-gray-900 mb-4">Cero Caries Infantil</h3>
              <p className="text-gray-600 leading-relaxed mb-8 font-medium">Programa de sellantes y fluorización focalizado en niños de escasos recursos para asegurar un futuro sin dolor dental.</p>
            </div>
            
            {/* Sonrisas Doradas */}
            <div className="bg-blue-50 rounded-[2rem] p-10 border border-blue-100 hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-blue-200 rounded-2xl flex items-center justify-center mb-8 text-blue-700">
                <PersonStanding className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-headline font-bold text-gray-900 mb-4">Sonrisas Doradas</h3>
              <p className="text-gray-600 leading-relaxed mb-8 font-medium">Atención especializada y prótesis sociales para adultos mayores, devolviéndoles la funcionalidad y la autoestima.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats & Education */}
      <section id="impacto" className="py-24 px-6 lg:px-8 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="grid grid-cols-2 gap-6 h-full">
              <div className="space-y-6">
                <div className="h-64 rounded-3xl overflow-hidden shadow-lg bg-gray-200">
                  <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Educación" className="w-full h-full object-cover" />
                </div>
                <div className="h-56 rounded-3xl overflow-hidden shadow-lg bg-primary flex flex-col justify-center p-8 text-white">
                  <span className="text-5xl font-headline font-extrabold mb-4">+5,000</span>
                  <span className="text-lg font-medium opacity-90 leading-snug">Niños educados en prevención</span>
                </div>
              </div>
              
              <div className="space-y-6 pt-12">
                <div className="h-56 rounded-3xl overflow-hidden shadow-lg bg-purple-700 flex flex-col justify-center p-8 text-white">
                  <span className="text-5xl font-headline font-extrabold mb-4">120+</span>
                  <span className="text-lg font-medium opacity-90 leading-snug">Escuelas visitadas anualmente</span>
                </div>
                <div className="h-64 rounded-3xl overflow-hidden shadow-lg bg-gray-200">
                  <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Niños" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-5xl font-headline font-extrabold text-gray-900 mb-8 leading-[1.1] tracking-tight">Iniciativas Educativas para Familias</h2>
              <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                Entendemos que la verdadera salud comienza con el conocimiento. Por ello, desarrollamos talleres lúdicos y materiales educativos diseñados para que padres e hijos aprendan juntos hábitos que durarán toda la vida.
              </p>
              
              <ul className="space-y-8">
                <li className="flex items-start gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-xl mb-2">Talleres "Padres Guía"</h4>
                    <p className="text-gray-600">Capacitación sobre nutrición y cuidados dentales tempranos.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-xl mb-2">Kit de Salud Escolar</h4>
                    <p className="text-gray-600">Entrega de cepillos, pastas y guías ilustradas en colegios públicos.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-extrabold text-gray-900 mb-6">Nuestra Huella en Imágenes</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Cada foto cuenta la historia de un compromiso renovado con el bienestar de nuestra gente.</p>
          </div>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            <div className="break-inside-avoid relative group rounded-3xl overflow-hidden shadow-md bg-gray-200">
              <img src="https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Galeria" className="w-full object-cover" />
            </div>
            <div className="break-inside-avoid relative group rounded-3xl overflow-hidden shadow-md bg-gray-200">
              <img src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Galeria" className="w-full object-cover" />
            </div>
            <div className="break-inside-avoid relative group rounded-3xl overflow-hidden shadow-md bg-gray-200">
              <img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Galeria" className="w-full object-cover" />
            </div>
            <div className="break-inside-avoid relative group rounded-3xl overflow-hidden shadow-md bg-gray-200">
              <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Galeria" className="w-full object-cover" />
            </div>
            <div className="break-inside-avoid relative group rounded-3xl overflow-hidden shadow-md bg-gray-200">
              <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Galeria" className="w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Quote CTA */}
      <section className="py-32 px-6 lg:px-8 bg-primary text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline font-extrabold mb-10 tracking-tight italic leading-tight">
            "Creemos que una sonrisa saludable es el primer paso hacia una vida digna y llena de oportunidades."
          </h2>
          <p className="text-2xl font-medium text-emerald-100">— Dra. Tatiana Campaña</p>
        </div>
      </section>
    </div>
  );
}
