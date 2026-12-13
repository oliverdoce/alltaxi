/* Nordic Trust Green Design
 * Primary: Forest Green (#2D5016) - environmental responsibility
 * Secondary: Sage Green (#84A98C) - calm, harmony  
 * Accent: Sunflower Yellow (#FACC15) - CTA buttons
 * Background: Warm cream (#FEFDF8)
 */

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Truck, Recycle, Home as HomeIcon, Package, Clock, CheckCircle2, MapPin, Mail, ArrowRight, Leaf, Users, Shield, HelpCircle, ChevronDown, Send, AlertCircle, Loader2, ShoppingBag, Box } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";
import MobileMenu from "@/components/MobileMenu";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function HomePage() {
  const scrollToContact = () => {
    document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    message: ''
  });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess(false);

    // Validate required fields
    if (!formData.name || !formData.phone) {
      setFormError('Vänligen fyll i namn och telefonnummer.');
      return;
    }

    setFormLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        setFormSuccess(true);
        setFormData({ name: '', phone: '', address: '', message: '' });
      } else {
        throw new Error(result.error || 'Något gick fel');
      }
    } catch (err) {
      console.error('Error sending message:', err);
      setFormError('Det uppstod ett fel. Försök igen eller ring oss direkt på 076-7748020.');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FEFDF8]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FEFDF8]/95 backdrop-blur-sm border-b border-[#2D5016]/10">
        <div className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between">
          {/* Left: Mobile Menu + Logo */}
          <div className="flex items-center gap-2">
            <MobileMenu />
            <div className="w-10 h-10 bg-[#2D5016] rounded-full flex items-center justify-center">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl md:text-2xl font-bold text-[#2D5016]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Alltaxi
            </span>
          </div>
          {/* Center: Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#tjanster" className="text-[#1F2937] hover:text-[#2D5016] transition-colors font-medium">Tjänster</a>
            <a href="#bud-arenden" className="text-[#1F2937] hover:text-[#2D5016] transition-colors font-medium">Bud & Ärenden</a>
            <a href="#priser" className="text-[#1F2937] hover:text-[#2D5016] transition-colors font-medium">Priser</a>
            <a href="#omraden" className="text-[#1F2937] hover:text-[#2D5016] transition-colors font-medium">Områden</a>
            <a href="#kontakt" className="text-[#1F2937] hover:text-[#2D5016] transition-colors font-medium">Kontakt</a>
          </div>
          {/* Right: Phone CTA */}
          <a href="tel:076-7748020" className="flex items-center gap-2 bg-[#FACC15] hover:bg-[#EAB308] text-[#1F2937] px-3 md:px-4 py-2 rounded-full font-bold transition-all hover:scale-105 text-sm md:text-base">
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">076-7748020</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[70vh] md:min-h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero.png" 
            alt="Alltaxi servicebil" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2D5016]/90 via-[#2D5016]/70 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-2xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-[#FACC15] text-[#1F2937] px-4 py-1 rounded-full text-sm font-bold mb-6">
              Baserad i Örebro
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Bortforsling & Budtjänster i Örebro
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 md:mb-8 leading-relaxed">
              Vi hämtar, lastar och kör bort – och nu hjälper vi dig även med bud, leveranser och vardagliga ärenden. Snabb och pålitlig service i hela Örebroregionen.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button 
                onClick={scrollToContact}
                className="bg-[#FACC15] hover:bg-[#EAB308] text-[#1F2937] text-base md:text-lg px-6 md:px-8 py-4 md:py-6 rounded-full font-bold transition-all hover:scale-105 shadow-lg"
              >
                Boka nu
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <a 
                href="tel:076-7748020"
                className="flex items-center justify-center gap-2 bg-[#2D5016] hover:bg-[#1F3A0F] text-white text-base md:text-lg px-6 md:px-8 py-4 md:py-6 rounded-full font-bold transition-all shadow-lg hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Ring oss direkt
              </a>
            </div>
          </motion.div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 md:h-24">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.1,118.92,156.63,69.08,321.39,56.44Z" fill="#FEFDF8"></path>
          </svg>
        </div>
      </section>

      {/* Simple as 1-2-3 Section */}
      <section className="py-20 bg-[#FEFDF8]">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#2D5016] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Enkelt som 1-2-3
            </h2>
            <p className="text-lg text-[#1F2937]/70 max-w-2xl mx-auto">
              Vi gör det enkelt att få saker gjorda. Oavsett om det gäller bortforsling eller leveranser – vi tar hand om allt.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { num: "1", title: "Boka tjänst", desc: "Ring oss eller fyll i formuläret. Vi återkommer snabbt med en tid som passar dig.", icon: Phone },
              { num: "2", title: "Vi utför uppdraget", desc: "Vi kommer och hämtar, levererar eller utför ditt ärende. Du behöver inte oroa dig.", icon: Users },
              { num: "3", title: "Klart & betalt", desc: "Uppdraget slutförs snabbt och smidigt. Vi fakturerar efteråt för din bekvämlighet.", icon: CheckCircle2 }
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <Card className="relative bg-white border-none shadow-lg hover:shadow-xl transition-shadow overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#2D5016] to-[#84A98C]" />
                  <CardContent className="p-8 text-center">
                    <div className="w-20 h-20 bg-[#2D5016]/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#2D5016]/20 transition-colors">
                      <span className="text-4xl font-bold text-[#2D5016]" style={{ fontFamily: "'Playfair Display', serif" }}>{step.num}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#2D5016] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{step.title}</h3>
                    <p className="text-[#1F2937]/70">{step.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* New Services Section: Bud & Ärenden */}
      <section id="bud-arenden" className="py-20 bg-[#F3F4F6]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-[#2D5016] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Bud, Leveranser & Ärenden
              </h2>
              <p className="text-lg text-[#1F2937]/70 mb-8 leading-relaxed">
                Behöver du hjälp med mer än bara bortforsling? Vi har utökat våra tjänster för att göra din vardag enklare. Nu kan du anlita oss för allt från snabba bud till hjälp med inköp.
              </p>
              
              <div className="space-y-4">
                {[
                  { icon: Package, title: "Bud & Leverans", desc: "Vi kör ut paket, möbler eller andra föremål snabbt och säkert." },
                  { icon: ShoppingBag, title: "Butikshämtning", desc: "Har du köpt något på IKEA eller en annan butik? Vi hämtar och levererar hem till dig." },
                  { icon: Clock, title: "Vardagsärenden", desc: "Behöver du hjälp med att hämta något eller uträtta ett ärende? Vi fixar det." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#2D5016] rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2D5016]">{item.title}</h4>
                      <p className="text-[#1F2937]/70 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button 
                onClick={scrollToContact}
                className="mt-10 bg-[#2D5016] hover:bg-[#1a300d] text-white px-8 py-6 rounded-full font-bold"
              >
                Boka bud eller ärende
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/images/customers.jpg" 
                  alt="Bud och leveransservice" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#FACC15] p-6 rounded-2xl shadow-xl hidden md:block">
                <p className="text-[#1F2937] font-bold text-xl">Snabb service</p>
                <p className="text-[#1F2937]/70">Ofta samma dag!</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section (Existing) */}
      <section id="tjanster" className="py-20 bg-[#2D5016] relative">
        <div className="absolute top-0 left-0 right-0 overflow-hidden rotate-180">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 md:h-24">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.1,118.92,156.63,69.08,321.39,56.44Z" fill="#FEFDF8"></path>
          </svg>
        </div>

        <div className="container mx-auto px-4 pt-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Våra Tjänster
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Vi erbjuder kompletta lösningar för både privatpersoner och företag i Örebro.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: "Grovavfall", desc: "Möbler, husgeråd, cyklar och annat som inte hör hemma i den vanliga soptunnan.", icon: HomeIcon },
              { title: "Elektronik", desc: "TV-apparater, datorer, vitvaror och allt med sladd eller batteri.", icon: Package },
              { title: "Trädgårdsavfall", desc: "Grenar, löv, gräsklipp och annat organiskt material från din trädgård.", icon: Leaf },
              { title: "Byggavfall", desc: "Trä, gips, metall och annat spill från din renovering eller ombyggnad.", icon: Truck },
              { title: "Dödsbo & Flytt", desc: "Vi hjälper till med tömning och bortforsling vid flytt eller dödsbo.", icon: Users },
              { title: "Företagsservice", desc: "Löpande hämtning av kontorsavfall, emballage och annat företagsrelaterat.", icon: Shield }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-all group h-full">
                  <CardContent className="p-6 md:p-8">
                    <div className="w-12 h-12 bg-[#FACC15] rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <service.icon className="w-6 h-6 text-[#1F2937]" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{service.title}</h3>
                    <p className="text-white/70 leading-relaxed">{service.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="priser" className="py-20 bg-[#FEFDF8]">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#2D5016] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Enkla & Tydliga Priser
            </h2>
            <p className="text-lg text-[#1F2937]/70 max-w-2xl mx-auto">
              Vi tror på transparens. Inga dolda avgifter, bara ärliga priser för ett väl utfört jobb.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {[
              { name: "Liten", price: "995", vol: "Upp till 2 m³", weight: "100 kg ingår", features: ["15 min lasttid", "Sortering ingår", "Återvinningsavgift"] },
              { name: "Mellan", price: "1 695", vol: "Upp till 4 m³", weight: "200 kg ingår", features: ["15 min lasttid", "Sortering ingår", "Återvinningsavgift"], popular: true },
              { name: "Stor", price: "2 995", vol: "Upp till 8 m³", weight: "400 kg ingår", features: ["15 min lasttid", "Sortering ingår", "Återvinningsavgift"] },
              { name: "Extra Stor", price: "4 495", vol: "Upp till 12 m³", weight: "600 kg ingår", features: ["15 min lasttid", "Sortering ingår", "Återvinningsavgift"] }
            ].map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className={`relative h-full border-2 ${plan.popular ? 'border-[#FACC15] shadow-2xl scale-105 z-10' : 'border-[#2D5016]/10 shadow-lg'} bg-white overflow-hidden`}>
                  {plan.popular && (
                    <div className="absolute top-0 right-0 bg-[#FACC15] text-[#1F2937] px-4 py-1 text-xs font-bold uppercase tracking-wider">
                      Populärast
                    </div>
                  )}
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold text-[#2D5016] mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1 mb-6">
                      <span className="text-4xl font-bold text-[#1F2937]">{plan.price}</span>
                      <span className="text-[#1F2937]/60 font-medium">kr</span>
                    </div>
                    <div className="space-y-4 mb-8">
                      <div className="flex items-center gap-2 text-[#2D5016] font-semibold">
                        <Truck className="w-4 h-4" />
                        {plan.vol}
                      </div>
                      <div className="flex items-center gap-2 text-[#2D5016]/70 text-sm">
                        <Package className="w-4 h-4" />
                        {plan.weight}
                      </div>
                      <div className="pt-4 border-t border-gray-100 space-y-3">
                        {plan.features.map((f, j) => (
                          <div key={j} className="flex items-center gap-2 text-sm text-[#1F2937]/70">
                            <CheckCircle2 className="w-4 h-4 text-[#84A98C]" />
                            {f}
                          </div>
                        ))}
                      </div>
                    </div>
                    <Button 
                      onClick={scrollToContact}
                      className={`w-full py-6 rounded-xl font-bold transition-all ${plan.popular ? 'bg-[#FACC15] hover:bg-[#EAB308] text-[#1F2937]' : 'bg-[#2D5016] hover:bg-[#1a300d] text-white'}`}
                    >
                      Välj {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 max-w-3xl mx-auto bg-[#2D5016]/5 rounded-2xl p-6 md:p-8 border border-[#2D5016]/10">
            <h4 className="font-bold text-[#2D5016] mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Viktig information om priser
            </h4>
            <div className="grid sm:grid-cols-2 gap-4 text-sm text-[#1F2937]/70">
              <p>• Extra vikt utöver paket: 3 kr/kg</p>
              <p>• Extra lasttid: 275 kr per påbörjad 30 min</p>
              <p>• Extra hjälpare: 550 kr/timme</p>
              <p>• Alla priser är inklusive moms</p>
            </div>
            <p className="mt-6 text-xs text-[#1F2937]/50 italic">
              * För bud och ärenden gäller fast pris enligt överenskommelse. Kontakta oss för en kostnadsfri offert!
            </p>
          </div>
        </div>
      </section>

      {/* Areas Section */}
      <section id="omraden" className="py-20 bg-[#2D5016] text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 overflow-hidden rotate-180">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 md:h-24">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.1,118.92,156.63,69.08,321.39,56.44Z" fill="#FEFDF8"></path>
          </svg>
        </div>

        <div className="container mx-auto px-4 pt-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
              Vi finns i hela Örebroregionen
            </h2>
            <p className="text-lg text-white/80 mb-12 leading-relaxed text-center">
              Oavsett var i regionen du befinner dig kan du lita på Alltaxi. Vi täcker alla stadsdelar och närliggande orter med samma snabba och pålitliga service.
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-12">
              {[
                "Örebro", "Kumla", "Hallsberg", "Lindesberg", "Nora", "Askersund",
                "Lekeberg", "Ljusnarsberg", "Hällefors", "Karlskoga", "Degerfors", "Laxå",
                "Hampetorp", "Fjugesta", "Odensbacken", "Vintrosa", "Garphyttan", "Kilsmo"
              ].map((area, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/5 p-3 rounded-lg border border-white/10">
                  <MapPin className="w-4 h-4 text-[#FACC15]" />
                  <span className="text-sm font-medium">{area}</span>
                </div>
              ))}
            </div>
            
            <div className="p-6 bg-white/10 rounded-2xl border border-white/20 text-center">
              <p className="font-bold text-[#FACC15] mb-2">Hittar du inte din ort?</p>
              <p className="text-sm text-white/70">Vi kör ofta även utanför dessa områden. Ring oss så ser vi om vi kan hjälpa dig!</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-[#FEFDF8]">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <HelpCircle className="w-8 h-8 text-[#2D5016]" />
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#2D5016]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Vanliga frågor
              </h2>
            </div>
            <p className="text-lg text-[#1F2937]/70 max-w-2xl mx-auto">
              Här hittar du svar på de vanligaste frågorna om våra tjänster
            </p>
          </motion.div>

          <motion.div 
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {[
                {
                  q: "Vad ingår i grundpriset för bortforsling?",
                  a: "I grundpriset ingår hämtning med 1 man och fordon, upp till 15 minuters lasttid, sortering och återvinning, samt en viss mängd vikt beroende på paket: Liten (100 kg), Mellan (200 kg), Stor (400 kg) eller Extra stor (600 kg)."
                },
                {
                  q: "Hur fungerar bud och ärenden?",
                  a: "För bud och ärenden ger vi dig ett fast pris baserat på uppdragets art och omfattning. Du beskriver vad du behöver hjälp med i kontaktformuläret eller via telefon, så återkommer vi med ett prisförslag direkt."
                },
                {
                  q: "Vilka tillägg kan tillkomma?",
                  a: "Utöver grundpriset kan följande tillägg tillkomma: Viktavgift (3 kr/kg) om du överskrider den inkluderade vikten i ditt paket, extra lasttid (275 kr per påbörjad halvtimme) om det tar längre än 15 minuter, samt hjälpare (550 kr/timme) om du behöver extra person för tunga lyft."
                },
                {
                  q: "Hur snabbt kan ni komma?",
                  a: "Vi strävar efter att utföra alla beställningar som kommer in före kl. 14:00 samma dag. Vid behov kan vi även boka in fasta hämtdagar eller specifika tider som passar dig."
                },
                {
                  q: "Måste jag vara hemma vid hämtning?",
                  a: "Nej, du behöver inte vara hemma. Så länge du ger oss tydliga instruktioner om var det som ska bortforslas finns eller vad som ska hämtas/lämnas kan vi utföra uppdraget utan att du är på plats."
                },
                {
                  q: "Vad hämtar ni?",
                  a: "Vi hämtar det mesta: möbler, vitvaror, elektronik, trädgårdsavfall, byggavfall, kontorsmaterial och mycket mer. Det enda vi inte tar är matavfall och farligt avfall som kräver särskild hantering."
                },
                {
                  q: "Behöver jag sortera innan ni kommer?",
                  a: "Nej, du behöver inte sortera något! Vi tar hand om all sortering och ser till att allt återvinns korrekt enligt gällande regler."
                },
                {
                  q: "Hur fungerar betalningen?",
                  a: "Vi fakturerar efter utfört uppdrag. Du får en tydlig specifikation med grundpris och eventuella tillägg. Vi accepterar faktura, Swish och kortbetalning."
                }
              ].map((faq, i) => (
                <AccordionItem 
                  key={i} 
                  value={`item-${i}`}
                  className="bg-white rounded-xl shadow-sm border border-[#2D5016]/10 px-6 overflow-hidden"
                >
                  <AccordionTrigger className="text-left text-[#2D5016] font-semibold hover:no-underline py-5">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#1F2937]/70 pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.p 
            className="text-center mt-8 text-[#1F2937]/60"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Har du fler frågor? <a href="#kontakt" className="text-[#2D5016] font-semibold hover:underline">Kontakta oss</a> så hjälper vi dig! <br/><span className="text-xs mt-2 block opacity-70">RUT-avdrag kan vara möjligt vid specifika flyttjänster, kontakta oss för mer information.</span>
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontakt" className="py-20 bg-[#2D5016] relative">
        <div className="absolute top-0 left-0 right-0 overflow-hidden rotate-180">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 md:h-24">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.1,118.92,156.63,69.08,321.39,56.44Z" fill="#FEFDF8"></path>
          </svg>
        </div>

        <div className="container mx-auto px-4 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Kontakta oss
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Redo att få hjälp? Ring oss direkt eller fyll i formuläret så återkommer vi inom kort med ett prisförslag.
              </p>
              
              <div className="space-y-6">
                <a href="tel:076-7748020" className="flex items-center gap-4 text-white hover:text-[#FACC15] transition-colors group">
                  <div className="w-14 h-14 bg-[#FACC15] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-[#1F2937]" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Ring oss</p>
                    <p className="text-2xl font-bold">076-7748020</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 text-white">
                  <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-[#FACC15]" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Baserade i</p>
                    <p className="text-xl font-semibold">Örebro</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white shadow-2xl">
                <CardContent className="p-6 sm:p-8">
                  {formSuccess ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-[#2D5016]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8 text-[#2D5016]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#2D5016] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                        Tack för din förfrågan!
                      </h3>
                      <p className="text-[#1F2937]/70 mb-6">
                        Vi har mottagit ditt meddelande och återkommer inom kort.
                      </p>
                      <Button
                        onClick={() => setFormSuccess(false)}
                        className="bg-[#FACC15] hover:bg-[#EAB308] text-[#1F2937] font-bold rounded-lg"
                      >
                        Skicka en ny förfrågan
                      </Button>
                    </div>
                  ) : (
                    <>
                      <h3 className="text-xl font-bold text-[#2D5016] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                        Boka uppdrag
                      </h3>

                      {formError && (
                        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
                          <AlertCircle className="w-4 h-4 flex-shrink-0" />
                          {formError}
                        </div>
                      )}

                      <form onSubmit={handleContactSubmit} className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-[#1F2937] mb-1">Namn *</label>
                          <input 
                            type="text" 
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            className="w-full px-4 py-3 border border-[#2D5016]/20 rounded-lg focus:ring-2 focus:ring-[#2D5016] focus:border-transparent outline-none transition-all"
                            placeholder="Ditt namn"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#1F2937] mb-1">Telefon *</label>
                          <input 
                            type="tel" 
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className="w-full px-4 py-3 border border-[#2D5016]/20 rounded-lg focus:ring-2 focus:ring-[#2D5016] focus:border-transparent outline-none transition-all"
                            placeholder="Ditt telefonnummer"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#1F2937] mb-1">Adress</label>
                          <input 
                            type="text" 
                            value={formData.address}
                            onChange={(e) => handleInputChange('address', e.target.value)}
                            className="w-full px-4 py-3 border border-[#2D5016]/20 rounded-lg focus:ring-2 focus:ring-[#2D5016] focus:border-transparent outline-none transition-all"
                            placeholder="Hämtnings- eller leveransadress"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#1F2937] mb-1">Beskriv ditt uppdrag</label>
                          <textarea 
                            rows={3}
                            value={formData.message}
                            onChange={(e) => handleInputChange('message', e.target.value)}
                            className="w-full px-4 py-3 border border-[#2D5016]/20 rounded-lg focus:ring-2 focus:ring-[#2D5016] focus:border-transparent outline-none transition-all resize-none"
                            placeholder="T.ex. hämta paket på IKEA, köra soffa till Kumla, eller bortforsling av 5 säckar..."
                          />
                        </div>
                        <Button 
                          type="submit"
                          disabled={formLoading}
                          className="w-full bg-[#FACC15] hover:bg-[#EAB308] text-[#1F2937] py-6 rounded-lg font-bold text-lg transition-all hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
                        >
                          {formLoading ? (
                            <>
                              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                              Skickar...
                            </>
                          ) : (
                            <>
                              <Send className="w-5 h-5 mr-2" />
                              Skicka förfrågan
                            </>
                          )}
                        </Button>
                      </form>
                    </>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a300d] text-white py-12 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-[#FACC15] rounded-full flex items-center justify-center">
                  <Truck className="w-4 h-4 text-[#1F2937]" />
                </div>
                <span className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Alltaxi</span>
              </div>
              <p className="text-white/60 leading-relaxed">
                Din pålitliga partner för bortforsling, budtjänster och vardagshjälp i Örebro. Vi gör det tunga jobbet åt dig.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Snabblänkar</h4>
              <ul className="space-y-4 text-white/60">
                <li><a href="#tjanster" className="hover:text-[#FACC15] transition-colors">Våra tjänster</a></li>
                <li><a href="#bud-arenden" className="hover:text-[#FACC15] transition-colors">Bud & Ärenden</a></li>
                <li><a href="#priser" className="hover:text-[#FACC15] transition-colors">Priser</a></li>
                <li><a href="#omraden" className="hover:text-[#FACC15] transition-colors">Områden</a></li>
                <li><a href="#kontakt" className="hover:text-[#FACC15] transition-colors">Kontakt</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Kontaktinfo</h4>
              <ul className="space-y-4 text-white/60">
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#FACC15]" />
                  <a href="tel:076-7748020" className="hover:text-white transition-colors">076-7748020</a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#FACC15]" />
                  Örebro med omnejd
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#FACC15]" />
                  Mån-Sön: 08:00 - 20:00
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-white/40 text-sm">
            <p>&copy; {new Date().getFullYear()} Alltaxi Örebro. Alla rättigheter förbehållna.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
