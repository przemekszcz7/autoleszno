/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Wrench, 
  Search, 
  Zap, 
  ShieldCheck, 
  Clock, 
  Phone, 
  MapPin, 
  ChevronRight,
  Menu,
  X,
  Gauge,
  Cpu,
  Facebook
} from "lucide-react";
import { useState, useEffect } from "react";

const LOGO_URL = "https://i.postimg.cc/PxqScHQd/679103822-996443586375835-7481450010660089901-n.jpg";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-bg-primary selection:bg-accent-orange selection:text-white">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-bg-dark/95 backdrop-blur-md border-b border-border-dark py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img 
              src={LOGO_URL} 
              alt="Logo" 
              className="w-10 h-10 object-cover rounded-sm"
              referrerPolicy="no-referrer"
            />
            <span className="font-display text-xl font-bold tracking-tight text-white">
              NAPRAWA <span className="text-accent-orange">AUTO-LESZNO</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 items-center">
            {[
              { label: "Usługi", href: "#uslugi" },
              { label: "O nas", href: "#o-nas" },
              { label: "Diagnostyka", href: "#diagnostyka" },
              { label: "Kontakt", href: "#kontakt" }
            ].map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className="font-ui text-sm font-semibold uppercase tracking-wider text-text-secondary hover:text-accent-orange transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a 
              href="tel:+48123456789" 
              className="bg-accent-orange hover:bg-accent-orange-dark text-white px-6 py-2 flex items-center gap-2 font-display uppercase tracking-widest text-sm font-bold transition-all orange-glow"
            >
              <Phone size={16} /> ZADZWOŃ TERAZ
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-bg-card border-b border-border-dark p-6 flex flex-col gap-4"
          >
            {[
              { label: "Usługi", href: "#uslugi" },
              { label: "O nas", href: "#o-nas" },
              { label: "Diagnostyka", href: "#diagnostyka" },
              { label: "Kontakt", href: "#kontakt" }
            ].map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className="font-ui text-lg font-bold uppercase text-text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a 
              href="tel:+48123456789" 
              className="mt-4 bg-accent-orange text-white py-4 text-center font-display font-bold uppercase tracking-widest"
              onClick={() => setIsMenuOpen(false)}
            >
              ZADZWOŃ: +48 123 456 789
            </a>
          </motion.div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center overflow-hidden bg-carbon">
          <div className="absolute inset-0 z-0">
             <img 
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2000&auto=format&fit=crop" 
              alt="Garage background" 
              className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-bg-primary via-bg-primary/80 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,0,0.05),transparent_70%)]" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="h-[2px] w-12 bg-accent-orange" />
                <span className="font-display text-accent-orange uppercase tracking-[0.3em] text-sm font-bold">
                  Eksperci od Twojego auta
                </span>
              </div>
              <h1 className="text-5xl md:text-8xl leading-none mb-6 font-display font-bold uppercase transition-all">
                PROFESJONALNA <br />
                <span className="text-accent-orange">NAPRAWA</span> <br />
                W LESZNIE
              </h1>
              <p className="text-text-secondary text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-sans">
                Pomoc przy naprawie samochodów — drobne naprawy, pomoc przy diagnozie, szybkie ogarnięcie problemów. Przywracamy Twoje auto do pełnej sprawności.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#kontakt" 
                  className="bg-accent-orange hover:bg-accent-orange-dark text-white px-10 py-5 font-display text-lg font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-3 orange-glow-strong"
                >
                  UMÓW WIZYTĘ <ChevronRight size={20} />
                </a>
                <a 
                  href="#uslugi" 
                  className="border border-white/20 hover:border-accent-orange text-white px-10 py-5 font-display text-lg font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-3 backdrop-blur-sm"
                >
                  NASZE USŁUGI
                </a>
              </div>
            </motion.div>
          </div>

          {/* Bottom Decoration */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
            <span className="text-[10px] text-text-muted uppercase tracking-[0.3em]">Scroll</span>
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-[1px] h-12 bg-gradient-to-b from-accent-orange to-transparent"
            />
          </div>

          {/* Bottom Decoration Bar */}
          <div className="absolute bottom-0 left-0 right-0">
            <div className="stripe-warning" />
          </div>
        </section>

        {/* Services Grid */}
        <section id="uslugi" className="py-24 bg-bg-secondary">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
              <div>
                <span className="font-display text-accent-orange uppercase tracking-[0.2em] text-xs font-bold mb-3 block">
                  Czym się zajmujemy
                </span>
                <h2 className="text-3xl md:text-5xl">NASZE USŁUGI</h2>
              </div>
              <p className="text-text-muted max-w-md text-right hidden md:block">
                Oferujemy szeroki zakres usług mechanicznych, od szybkich diagnoz po precyzyjne naprawy podzespołów.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "DROBNE NAPRAWY",
                  desc: "Szybka pomoc przy bieżących usterkach. Wymiana filtrów, klocków hamulcowych i innych elementów eksploatacyjnych.",
                  icon: Wrench
                },
                {
                  title: "DIAGNOSTYKA",
                  desc: "Zaawansowana diagnostyka komputerowa i mechaniczna. Znajdujemy przyczynę problemu tam, gdzie inni wymiękają.",
                  icon: Search
                },
                {
                  title: "SZYBKIE OGARNIĘCIE",
                  desc: "Problemy z którymi trzeba się zmierzyć tu i teraz. Ekspresowe naprawy, które pozwolą Ci ruszyć w dalszą drogę.",
                  icon: Zap
                },
                {
                  title: "ELEKTRONIKA",
                  desc: "Naprawa systemów elektronicznych, kasowanie błędów, kodowanie i pomoc przy modułach sterujących.",
                  icon: Cpu
                },
                {
                  title: "UKŁADY JEZDNE",
                  desc: "Serwis zawieszenia, układów hamulcowych oraz kierowniczych dla Twojego bezpieczeństwa na drodze.",
                  icon: Gauge
                },
                {
                  title: "PRZEGLĄDY",
                  desc: "Kompleksowe sprawdzenie stanu technicznego pojazdu przed zakupem lub dłuższą trasą.",
                  icon: ShieldCheck
                }
              ].map((service, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -10 }}
                  className="bg-bg-card border border-border-dark p-8 group transition-all hover:border-accent-orange/30 overflow-hidden relative"
                >
                  <div className="bg-bg-primary w-16 h-16 flex items-center justify-center mb-8 border border-border-dark group-hover:border-accent-orange transition-colors">
                    <service.icon className="text-accent-orange" size={32} />
                  </div>
                  <h3 className="text-2xl mb-4 group-hover:text-accent-orange transition-colors">{service.title}</h3>
                  <p className="text-text-secondary leading-relaxed mb-6">
                    {service.desc}
                  </p>
                  <div className="absolute -bottom-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <service.icon size={120} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Us / About */}
        <section id="o-nas" className="py-24 relative overflow-hidden">
          <div className="bg-metal absolute inset-0 -z-10" />
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-carbon border border-border-dark p-4 relative group">
                <img 
                  src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?q=80&w=1200&auto=format&fit=crop" 
                  alt="Mechanic working" 
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-accent-orange" />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-accent-orange" />
                
                {/* Years Experience Badge */}
                <div className="absolute -bottom-6 sm:-bottom-8 left-6 sm:left-12 bg-accent-orange p-4 sm:p-6 orange-glow">
                  <div className="font-display text-3xl sm:text-4xl font-bold leading-none">10+</div>
                  <div className="font-display text-[10px] sm:text-xs font-bold uppercase tracking-widest mt-1">LAT DOŚWIADCZENIA</div>
                </div>
              </div>
            </motion.div>

            <div>
              <span className="font-display text-accent-orange uppercase tracking-[0.2em] text-xs font-bold mb-3 block">
                Dlaczego my?
              </span>
              <h2 className="text-4xl md:text-5xl mb-8">PROFESJONALIZM W KAŻDYM CALU</h2>
              <p className="text-text-secondary text-lg mb-8 leading-relaxed">
                Pasja do motoryzacji i lata doświadczenia pozwalają nam na szybką i trafną diagnozę. Nie boimy się trudnych przypadków, a do każdego auta podchodzimy jak do własnego.
              </p>

              <div className="space-y-6">
                {[
                  { title: "Szybkia Realizacja", icon: Clock },
                  { title: "Indywidualne Podejście", icon: Search },
                  { title: "Gwarancja Jakości", icon: ShieldCheck }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full border border-border-orange flex items-center justify-center shrink-0">
                      <item.icon className="text-accent-orange" size={20} />
                    </div>
                    <div>
                      <h4 className="font-ui font-bold text-white uppercase text-sm tracking-widest">{item.title}</h4>
                      <p className="text-xs text-text-muted mt-1">Zawsze stawiamy na zadowolenie klienta i trwałość naprawy.</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Diagnosis Section */}
        <section id="diagnostyka" className="py-20 md:py-24 bg-bg-dark border-y border-border-dark">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <span className="font-display text-accent-orange uppercase tracking-[0.2em] text-xs font-bold mb-3 block">
              Coś stuka? Coś puka?
            </span>
            <h2 className="text-3xl md:text-6xl mb-6 md:mb-8">POMOC PRZY DIAGNOZIE</h2>
            <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-10 md:mb-12">
              Masz problem z autem i nie wiesz od czego zacząć? Przyjedź do nas. Zdiagnozujemy problem i podpowiemy najlepsze rozwiązanie.
            </p>
            <div className="flex justify-center">
              <a 
                href="tel:+48123456789" 
                className="inline-flex flex-col items-center gap-2 group"
              >
                <div className="w-20 h-20 rounded-full bg-accent-orange flex items-center justify-center orange-glow group-hover:scale-110 transition-transform">
                  <Phone size={32} className="text-white" />
                </div>
                <span className="font-display text-2xl font-bold mt-4 tracking-wider">+48 123 456 789</span>
                <span className="font-ui text-text-muted uppercase text-xs tracking-widest">Kliknij aby zadzwonić</span>
              </a>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="kontakt" className="py-24 bg-bg-primary relative overflow-hidden">
          <div className="bg-carbon absolute inset-0 opacity-10" />
          <div className="max-w-7xl mx-auto px-4 relative z-10">
             <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                  <span className="font-display text-accent-orange uppercase tracking-[0.2em] text-xs font-bold mb-3 block">
                    Gdzie nas znaleźć?
                  </span>
                  <h2 className="text-4xl md:text-5xl">LOKALIZACJA & KONTAKT</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-bg-card border border-border-dark p-8 group hover:border-accent-orange/30 transition-all orange-glow">
                    <div className="w-14 h-14 bg-bg-primary border border-border-dark flex items-center justify-center mb-6 group-hover:border-accent-orange transition-colors">
                      <MapPin className="text-accent-orange" size={24} />
                    </div>
                    <h4 className="font-display text-xl mb-4 uppercase tracking-widest">NASZ ADRES</h4>
                    <p className="text-text-secondary leading-relaxed">ul. Mechaniczna 15<br />64-100 Leszno, Polska</p>
                  </div>

                  <div className="bg-bg-card border border-border-dark p-8 group hover:border-accent-orange/30 transition-all orange-glow">
                    <div className="w-14 h-14 bg-bg-primary border border-border-dark flex items-center justify-center mb-6 group-hover:border-accent-orange transition-colors">
                      <Phone className="text-accent-orange" size={24} />
                    </div>
                    <h4 className="font-display text-xl mb-4 uppercase tracking-widest">ZADZWOŃ</h4>
                    <p className="text-text-secondary leading-relaxed">+48 123 456 789<br />+48 987 654 321</p>
                  </div>

                  <div className="bg-bg-card border border-border-dark p-8 group hover:border-accent-orange/30 transition-all orange-glow">
                    <div className="w-14 h-14 bg-bg-primary border border-border-dark flex items-center justify-center mb-6 group-hover:border-accent-orange transition-colors">
                      <Clock className="text-accent-orange" size={24} />
                    </div>
                    <h4 className="font-display text-xl mb-4 uppercase tracking-widest">OTWARTE</h4>
                    <p className="text-text-secondary leading-relaxed">Pon-Pt: 08:00 - 18:00<br />Sobota: 09:00 - 14:00</p>
                  </div>
                </div>
             </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-bg-dark pt-16 pb-8 border-t border-border-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
             <div className="flex items-center gap-3">
              <img 
                src={LOGO_URL} 
                alt="Logo" 
                className="w-12 h-12 object-cover rounded-sm"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="font-display text-2xl font-bold tracking-tight text-white leading-none">
                  NAPRAWA <span className="text-accent-orange">AUTO-LESZNO</span>
                </span>
                <span className="text-[10px] text-text-muted tracking-[0.4em] uppercase mt-1">Eksperci od Twojego auta</span>
              </div>
            </div>

            <div className="flex gap-6 items-center">
              <a 
                href="https://www.facebook.com/profile.php?id=61563670742747" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 border border-white/10 flex items-center justify-center hover:border-accent-orange text-text-muted hover:text-white transition-all orange-glow"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border-dark/30 gap-6">
            <p className="text-text-muted text-sm mx-auto">
              &copy; {new Date().getFullYear()} Naprawa Auto-Leszno. Wszelkie prawa zastrzeżone.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
