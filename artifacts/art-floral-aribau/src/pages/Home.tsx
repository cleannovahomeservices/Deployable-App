import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin, Star, ChevronRight, Clock, ArrowRight } from "lucide-react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}>
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#hero" className="text-xl md:text-2xl font-serif font-semibold tracking-wide z-50 relative text-foreground">
            Art Floral Aribau
          </a>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#productos" className="text-sm font-medium hover:text-primary transition-colors">Catálogo</a>
            <a href="#nosotros" className="text-sm font-medium hover:text-primary transition-colors">Nosotros</a>
            <a href="#resenas" className="text-sm font-medium hover:text-primary transition-colors">Reseñas</a>
            <a href="#visita" className="text-sm font-medium hover:text-primary transition-colors">Encuéntranos</a>
            <a href="tel:+34601073904" className="inline-flex items-center justify-center h-10 px-6 text-sm font-medium text-white bg-primary hover:bg-primary/90 transition-colors">
              Llamar
            </a>
          </nav>

          <button 
            className="md:hidden z-50 relative p-2 -mr-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8 text-xl font-serif">
              <a href="#productos" onClick={closeMenu} className="hover:text-primary transition-colors">Catálogo</a>
              <a href="#nosotros" onClick={closeMenu} className="hover:text-primary transition-colors">Sobre Nosotros</a>
              <a href="#resenas" onClick={closeMenu} className="hover:text-primary transition-colors">Reseñas</a>
              <a href="#visita" onClick={closeMenu} className="hover:text-primary transition-colors">Visítanos</a>
              <a href="tel:+34601073904" onClick={closeMenu} className="mt-4 inline-flex items-center justify-center h-12 px-8 text-base font-sans font-medium text-white bg-primary">
                Llamar Ahora
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center pt-20">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://dtxwzgdwfqhxzoxngnjt.supabase.co/storage/v1/object/public/extractions/02a719c1-606c-4ea2-8c6d-8d12dc02b328/ai-hero.png"
              alt="Interior de Art Floral Aribau"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/35" />
          </div>
          
          <div className="container relative z-10 mx-auto px-6 text-center text-white">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="max-w-3xl mx-auto"
            >
              <motion.div variants={fadeIn} className="flex items-center justify-center gap-2 mb-6">
                <div className="flex items-center bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 mr-1.5" />
                  <span className="text-sm font-medium">4.8 / 5 en Google (44 reseñas)</span>
                </div>
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium mb-6 leading-tight">
                El arte de <br className="hidden md:block"/> regalar belleza.
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-lg md:text-xl text-white/90 mb-10 max-w-xl mx-auto font-light">
                Flores frescas, diseños artesanales y una atención de primera en el corazón de Sarrià-Sant Gervasi, Barcelona.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="tel:+34601073904" className="w-full sm:w-auto inline-flex items-center justify-center h-14 px-8 text-base font-medium bg-primary text-white hover:bg-primary/90 transition-colors">
                  <Phone className="w-5 h-5 mr-2" />
                  Llamar a la tienda
                </a>
                <a href="https://www.google.com/maps/search/?api=1&query=Art%20Floral%20Aribau&query_place_id=ChIJF-C3zp-ipBIRcj19MoDlFvo" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center h-14 px-8 text-base font-medium bg-white text-gray-900 hover:bg-gray-100 transition-colors">
                  <MapPin className="w-5 h-5 mr-2" />
                  Cómo llegar
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Catalog Section */}
        <section id="productos" className="py-24 md:py-32 bg-background">
          <div className="container mx-auto px-6 md:px-12">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
              className="text-center mb-16 md:mb-24"
            >
              <h2 className="text-3xl md:text-5xl font-serif font-medium mb-4 text-foreground">Nuestro Trabajo</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Selección cuidada de nuestros arreglos más recientes, elaborados con flor fresca del día.</p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
              {[
                { src: "/images/photo-01.jpg", alt: "Campo de tulipanes rosa brillante" },
                { src: "/images/photo-05.jpg", alt: "Ramo de flores frescas envuelto en papel kraft" },
                { src: "/images/photo-06.png", alt: "Exposición de flores variadas en tienda" },
                { src: "/images/photo-07.jpg", alt: "Composición lavanda púrpura, geranios rosas" },
                { src: "/images/photo-08.jpg", alt: "Limonero en maceta en la entrada" },
                { src: "/images/photo-09.jpg", alt: "Variedad de plantas en macetas" }
              ].map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group relative aspect-[3/2] overflow-hidden bg-muted"
                >
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    loading="lazy"
                    style={{ filter: 'saturate(0.92) contrast(1.02)' }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </motion.div>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <p className="text-muted-foreground mb-6">Ofrecemos entrega a domicilio o recogida en tienda.</p>
              <a href="tel:+34601073904" className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors">
                Consulta disponibilidad <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="nosotros" className="py-24 md:py-32 bg-secondary/30">
          <div className="container mx-auto px-6 md:px-12">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeIn}
                className="w-full lg:w-1/2"
              >
                <div className="aspect-[4/5] relative overflow-hidden">
                  <img 
                    src="https://dtxwzgdwfqhxzoxngnjt.supabase.co/storage/v1/object/public/extractions/02a719c1-606c-4ea2-8c6d-8d12dc02b328/ai-ambient_section.png"
                    alt="Ambiente interior de la floristería"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
              
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
                className="w-full lg:w-1/2 space-y-8"
              >
                <motion.h2 variants={fadeIn} className="text-3xl md:text-5xl font-serif font-medium text-foreground leading-tight">
                  Diseño floral con <br/> alma y detalle
                </motion.h2>
                
                <motion.p variants={fadeIn} className="text-lg text-muted-foreground font-light leading-relaxed">
                  Art Floral Aribau no es solo una floristería, es un espacio dedicado a la belleza natural en pleno Sarrià-Sant Gervasi. Nos apasiona trabajar con la mejor flor fresca, seleccionando cada tallo para crear composiciones únicas que transmiten emociones.
                </motion.p>
                
                <motion.p variants={fadeIn} className="text-lg text-muted-foreground font-light leading-relaxed">
                  Ya sea un arreglo para una ocasión especial, el ramo de nacimiento para un nuevo miembro de la familia, o simplemente el placer de decorar tu hogar, nuestro equipo te asesorará con la cercanía y el gusto que nos caracteriza.
                </motion.p>
                
                <motion.div variants={fadeIn} className="pt-4 grid grid-cols-2 gap-6 border-t border-border">
                  <div>
                    <h4 className="font-serif text-xl mb-2 text-foreground">Servicios</h4>
                    <ul className="space-y-2 text-muted-foreground font-light text-sm">
                      <li>Entrega a domicilio</li>
                      <li>Retiro en tienda</li>
                      <li>Eventos y celebraciones</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-2 text-foreground">Pagos</h4>
                    <ul className="space-y-2 text-muted-foreground font-light text-sm">
                      <li>Tarjetas de crédito</li>
                      <li>Pagos NFC</li>
                      <li>Efectivo</li>
                    </ul>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="resenas" className="py-24 md:py-32 bg-background">
          <div className="container mx-auto px-6 md:px-12">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
              className="text-center mb-16 md:mb-24"
            >
              <h2 className="text-3xl md:text-5xl font-serif font-medium mb-4 text-foreground">Lo que dicen nuestros clientes</h2>
              <div className="flex justify-center items-center gap-1 text-yellow-500 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-muted-foreground text-lg">4.8 estrellas basadas en más de 40 opiniones reales</p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: "Sofia Guardincerri", text: "Una atención de 10 por parte de Alexandra. Me preparó un ramo de flores increíble y súper rápido. 100% recomendado el lugar" },
                { name: "Anastasia Vert", text: "Me encanta esta floristería! Las chicas son muy atentas y agradables, y hacen ramos muy bonitos. La recomiendo mucho!" },
                { name: "Jimena berroteran", text: "Me sorprendió muchísimo la calidad del arte floral, cada arreglo está hecho con muchísimo detalle y buen gusto. Se nota la pasión que le ponen a su trabajo y lo cuidadas que están las flores. Todo quedó incluso mejor de lo que esperaba. Sin duda volvería a elegirlos." },
                { name: "Alena Kozachek", text: "Muy buena atención y diseño de ramos diferentes y con flores muy frescas. Siempre que tengo un evento acudo a esta floristería, nunca falla!!" },
                { name: "victoria p", text: "Art Floral Aribau creó un ramo precioso para el nacimiento de mi nieta. Un ramo delicado, fresco, entrega puntual y atención cercana, totalmente recomendable siempre excelente." }
              ].map((review, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-card p-8 border border-border"
                >
                  <div className="flex text-yellow-500 mb-4">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-foreground/80 font-light italic mb-6 leading-relaxed">"{review.text}"</p>
                  <p className="font-serif font-medium text-foreground">— {review.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Visit Us / Map Section */}
        <section id="visita" className="py-24 bg-secondary/20">
          <div className="container mx-auto px-6 md:px-12">
            <div className="flex flex-col lg:flex-row gap-16 bg-white p-8 md:p-12 border border-border">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeIn}
                className="w-full lg:w-1/3"
              >
                <h2 className="text-3xl font-serif font-medium mb-8 text-foreground">Visítanos</h2>
                
                <div className="space-y-8">
                  <div>
                    <div className="flex items-center text-primary mb-2">
                      <MapPin className="w-5 h-5 mr-2" />
                      <h3 className="font-medium text-foreground">Ubicación</h3>
                    </div>
                    <p className="text-muted-foreground font-light ml-7">
                      Carrer d'Aribau, 312<br/>
                      Sarrià-Sant Gervasi<br/>
                      08006 Barcelona
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center text-primary mb-2">
                      <Clock className="w-5 h-5 mr-2" />
                      <h3 className="font-medium text-foreground">Horario</h3>
                    </div>
                    <ul className="text-muted-foreground font-light ml-7 space-y-1">
                      <li className="flex justify-between"><span>Lunes - Miércoles</span><span>9:00 - 21:00</span></li>
                      <li className="flex justify-between"><span>Jueves</span><span>7:00 - 21:00</span></li>
                      <li className="flex justify-between"><span>Viernes</span><span>9:00 - 21:00</span></li>
                      <li className="flex justify-between"><span>Sábado - Domingo</span><span>10:00 - 15:00</span></li>
                    </ul>
                  </div>
                  
                  <div className="pt-6">
                    <a href="https://www.google.com/maps/search/?api=1&query=Art%20Floral%20Aribau&query_place_id=ChIJF-C3zp-ipBIRcj19MoDlFvo" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors uppercase tracking-wider">
                      Ver en Google Maps <ChevronRight className="ml-1 w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full lg:w-2/3 h-[400px] lg:h-auto bg-muted min-h-[300px]"
              >
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2993.003923508119!2d2.143312276707328!3d41.39922539950796!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a498a1ceb7e017%3A0x1614e580327d3572!2sArt%20Floral%20Aribau!5e0!3m2!1sen!2ses!4v1700000000000!5m2!1sen!2ses" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa de ubicación de Art Floral Aribau"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Banner Section */}
        <section className="relative py-32 flex items-center justify-center">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://dtxwzgdwfqhxzoxngnjt.supabase.co/storage/v1/object/public/extractions/02a719c1-606c-4ea2-8c6d-8d12dc02b328/ai-ambient_footer.png"
              alt="Flores y composición floral"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          
          <div className="container relative z-10 mx-auto px-6 text-center text-white">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="max-w-2xl mx-auto"
            >
              <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6">Encuentra el arreglo perfecto</h2>
              <p className="text-lg text-white/90 font-light mb-10">Llámanos para hacer tu encargo o ven a visitarnos a nuestra tienda en Aribau.</p>
              <a href="tel:+34601073904" className="inline-flex items-center justify-center h-14 px-8 text-base font-medium bg-primary text-white hover:bg-primary/90 transition-colors">
                <Phone className="w-5 h-5 mr-2" />
                Llamar Ahora
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contacto" className="bg-background pt-16 pb-8 border-t border-border">
        <div className="container mx-auto px-6 md:px-12 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <h3 className="text-2xl font-serif font-semibold text-foreground mb-2">Art Floral Aribau</h3>
              <p className="text-muted-foreground font-light text-sm">Floristería premium en Barcelona</p>
            </div>
            
            <div className="flex gap-6 text-sm font-medium text-muted-foreground">
              <a href="#productos" className="hover:text-primary transition-colors">Catálogo</a>
              <a href="#nosotros" className="hover:text-primary transition-colors">Nosotros</a>
              <a href="#visita" className="hover:text-primary transition-colors">Ubicación</a>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-light">
            <p>© {new Date().getFullYear()} Art Floral Aribau. Todos los derechos reservados.</p>
            <p>Carrer d'Aribau, 312, 08006 Barcelona</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
