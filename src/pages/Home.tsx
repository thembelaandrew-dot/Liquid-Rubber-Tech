import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Zap, Droplet, Star, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesData, testimonials } from '../data';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <SEO 
        title="Liquid Rubber Tech | Waterproofing & Roofing in Eswatini" 
        description="Liquid Rubber Tech offers expert waterproofing, roof restoration, painting, and property maintenance services across Eswatini. Contact us for a quote."
        url="https://liquidrubbertech.co.za/"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "HomeAndConstructionBusiness",
            "name": "Liquid Rubber Tech Investments",
            "alternateName": "Liquid Rubber Tech",
            "image": "https://i.imgur.com/K1Pyv2G.jpeg",
            "logo": "https://i.imgur.com/96Q9RnA.jpeg",
            "description": "Professional property restoration, roofing, waterproofing, construction finishing, and maintenance company in Eswatini.",
            "priceRange": "$$",
            "hasMap": "https://maps.google.com/?q=Manzini,Eswatini",
            "currenciesAccepted": "SZL, ZAR",
            "paymentAccepted": "Cash, Bank Transfer, EFT",
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "SZ"
            },
            "areaServed": {
              "@type": "Country",
              "name": "Eswatini"
            },
            "telephone": "+268-7661-0372",
            "email": "lrteswatini@gmail.com",
            "url": "https://liquidrubbertech.co.za/",
            "sameAs": [
              "https://www.facebook.com/profile.php?id=61588501700280",
              "https://www.instagram.com/liquid_rubber_tech_sz?igsh=cXFuaGJtazA3NDh1"
            ],
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "07:00",
                "closes": "17:00"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Saturday",
                "opens": "07:00",
                "closes": "15:00"
              }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Liquid Rubber Tech",
            "url": "https://liquidrubbertech.co.za/",
            "publisher": {
              "@type": "Organization",
              "name": "Liquid Rubber Tech Investments",
              "logo": "https://i.imgur.com/96Q9RnA.jpeg"
            }
          }
        ]}
      />
      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-x-clip">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-brand-dark z-0 overflow-hidden">
          <img 
            src="https://i.imgur.com/K1Pyv2G.jpeg" 
            alt="Liquid Rubber Tech team applying premium waterproofing in Eswatini" 
            className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/50 to-transparent"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-blue/10 via-transparent to-transparent"></div>
          <div className="absolute top-1/4 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-brand-green/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 left-1/4 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-brand-blue/10 rounded-full blur-[150px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-14 sm:py-24 md:py-32 lg:py-44">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full glass-panel border-brand-green/30 mb-6 sm:mb-8 backdrop-blur-xl"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-brand-green animate-pulse shadow-[0_0_10px_rgba(57,255,20,0.8)] shrink-0"></span>
              <span className="text-[11px] sm:text-xs md:text-sm font-bold text-brand-green uppercase tracking-[0.15em] sm:tracking-[0.2em]">Eswatini's Premier Choice</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-2xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold text-white leading-[1.12] sm:leading-[1.08] mb-5 sm:mb-6 tracking-tight"
            >
              Liquid Rubber Tech<br />
              <span className="text-gradient">Waterproofing in Eswatini.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 sm:mb-10 max-w-2xl leading-relaxed font-light"
            >
              Professional property restoration, roofing, waterproofing, construction finishing, and maintenance company in Eswatini.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3.5 sm:gap-4"
            >
              <a href="https://wa.me/26876610372?text=Hello%20Liquid%20Rubber%20Tech%20Investments%2C%20I%20would%20like%20to%20request%20a%20quote." target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-brand-green to-brand-blue text-black font-bold text-base sm:text-lg hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:shadow-[0_0_30px_rgba(57,255,20,0.5)]">
                Get Quote <ArrowRight className="w-5 h-5" />
              </a>
              <a href="https://wa.me/26876610372?text=Hello%20Liquid%20Rubber%20Tech%20Investments%2C%20I%20found%20your%20website%20and%20would%20like%20to%20enquire%20about%20your%20services." target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl glass-panel glass-panel-hover text-white font-bold text-base sm:text-lg hover:scale-105 transition-all duration-300">
                WhatsApp Us
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 sm:py-20 md:py-24 relative z-10 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold mb-3 sm:mb-4">Our Core Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">From roofing and waterproofing to property finishing and maintenance.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {servicesData.filter(s => ['roof-restoration', 'waterproofing', 'painting', 'epoxy']).map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative glass-panel p-6 sm:p-8 hover:-translate-y-2 transition-all duration-300 flex flex-col h-full border border-white/5 hover:border-brand-green/30"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                  <service.icon className="w-28 h-28 sm:w-32 sm:h-32 text-brand-blue" />
                </div>
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-brand-green/10 to-brand-blue/10 border border-white/5 flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 group-hover:border-brand-green/30 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                    <service.icon className="w-7 h-7 sm:w-8 sm:h-8 text-brand-green group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 tracking-wide">{service.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 sm:mb-8 flex-grow">{service.description}</p>
                  <Link to={`/services/${service.id}`} className="inline-flex items-center py-2 text-sm font-bold text-brand-blue group-hover:text-brand-green transition-colors mt-auto uppercase tracking-wider">
                    Learn More <span className="sr-only">about {service.title}</span> <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10 sm:mt-12">
            <Link to="/services" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-brand-green text-white hover:text-brand-green transition-all duration-300">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 md:py-24 relative z-10 bg-[#080808] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold mb-5 sm:mb-6">SEAL. PROTECT.<br/><span className="text-brand-green">RESTORE.</span></h2>
              <p className="text-gray-400 text-base sm:text-lg mb-7 sm:mb-8 leading-relaxed">
                We engineer lasting solutions to prevent leaks, protect surfaces, and restore deteriorated properties. Our premium products and experienced team ensure your investment stands strong.
              </p>
              <ul className="space-y-5 sm:space-y-6">
                {[
                  { icon: ShieldCheck, title: 'SEAL', desc: 'Prevent leaks and water penetration with premium liquid-rubber technology.' },
                  { icon: Zap, title: 'PROTECT', desc: 'Protect roofs, walls, floors, and other property surfaces from damage.' },
                  { icon: Droplet, title: 'RESTORE', desc: 'Restore damaged, aged, dirty, or deteriorated property surfaces to their prime.' }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-full glass-panel flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-brand-blue" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base sm:text-lg">{item.title}</h3>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 sm:mt-10">
                <Link to="/about" className="inline-flex items-center gap-2 py-2 text-brand-blue font-bold hover:text-brand-green transition-colors uppercase tracking-wider text-sm">
                  Discover Our Story <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-80 sm:h-[440px] lg:h-[580px] rounded-2xl overflow-hidden glass-panel p-2 shadow-[0_0_30px_rgba(0,0,0,0.5)]"
            >
              <img src="https://i.imgur.com/K1Pyv2G.jpeg" alt="Completed waterproofing and roof restoration project in Eswatini" loading="lazy" className="w-full h-full object-cover rounded-xl" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent pointer-events-none rounded-xl"></div>
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 glass-panel p-4 sm:p-6 flex items-center justify-between gap-3">
                <div>
                  <p className="text-2xl sm:text-3xl font-display font-bold text-brand-green">15 Yrs</p>
                  <p className="text-[11px] sm:text-sm text-gray-300 font-bold tracking-wider uppercase">Warranty on selected systems</p>
                </div>
                <div className="w-px h-10 sm:h-12 bg-white/20 shrink-0"></div>
                <div>
                  <p className="text-2xl sm:text-3xl font-display font-bold text-brand-blue">100%</p>
                  <p className="text-[11px] sm:text-sm text-gray-300 font-bold tracking-wider uppercase">Leak-Free Guarantee</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-brand-green/10 to-brand-blue/10 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://i.imgur.com/7ArB8E7.jpeg')] opacity-5 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-6">Ready to secure your investment?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <a href="https://wa.me/26876610372?text=Hello%20Liquid%20Rubber%20Tech%20Investments%2C%20I%20would%20like%20to%20request%20a%20quote." target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl bg-white text-black font-bold text-base sm:text-lg hover:bg-brand-green transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(57,255,20,0.5)]">
              Request a Quote <ArrowRight className="w-5 h-5" />
            </a>
            <Link to="/gallery" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl glass-panel glass-panel-hover text-white font-bold text-base sm:text-lg transition-all duration-300">
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
