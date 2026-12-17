import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, MapPin, CreditCard, MessageCircle, Facebook, Instagram, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './ui/button';
import { services, categories, whatsappUrl, priceText, WHATSAPP_NUMBER, PHONE_DISPLAY, type Lang } from '@/data/services';

interface ContactSectionProps {
  currentLanguage: string;
}

const ContactSection: React.FC<ContactSectionProps> = ({ currentLanguage }) => {
  const lang = (currentLanguage === 'en' ? 'en' : 'es') as Lang;
  const [selectedService, setSelectedService] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [location, setLocation] = useState<'cabin' | 'home' | ''>('');
  const [formData, setFormData] = useState({ name: '', notes: '' });
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const content = {
    en: {
      title: "Contact Us",
      subtitle: "Book your appointment or reach out through your preferred channel",
      formTitle: "Book Your Appointment",
      formSubtitle: "Tell us what you need and we'll confirm availability on WhatsApp",
      preferredTime: "Preferred day and time",
      preferredTimePlaceholder: "E.g. Saturday morning",
      where: "In clinic or at home?",
      cabin: "In clinic",
      home: "At home",
      personalInfo: "Personal Information",
      name: "Full Name",
      notes: "Additional Notes (Optional)",
      bookNow: "Send request on WhatsApp",
      whatsappBooking: "Just message on WhatsApp",
      contactInfo: "Contact Information",
      hours: "Monday to Sunday, by appointment",
      location: "Cocoyoc",
      homeService: "Home service available",
      payment: "Payment: cash, bank transfer and card. Invoices are not issued.",
      serviceSelection: "Service",
      dateTimeSelection: "Day, time and place",
      personalInformation: "Personal Information",
      required: "Please choose a service and enter your name",
      socialTitle: "Follow Us",
      socialSubtitle: "Stay updated with our latest news and promotions",
      followInstagram: "Follow on Instagram",
      followFacebook: "Follow on Facebook",
      instagramDesc: "Client results and tips",
      facebookDesc: "See our latest treatments"
    },
    es: {
      title: "Contáctanos",
      subtitle: "Agenda tu cita o comunícate a través de tu canal preferido",
      formTitle: "Agenda Tu Cita",
      formSubtitle: "Cuéntanos qué necesitas y te confirmamos disponibilidad por WhatsApp",
      preferredTime: "Día y hora de preferencia",
      preferredTimePlaceholder: "Ej. sábado por la mañana",
      where: "¿En cabina o a domicilio?",
      cabin: "En cabina",
      home: "A domicilio",
      personalInfo: "Información Personal",
      name: "Nombre Completo",
      notes: "Notas Adicionales (Opcional)",
      bookNow: "Enviar solicitud por WhatsApp",
      whatsappBooking: "Solo escribir por WhatsApp",
      contactInfo: "Información de Contacto",
      hours: "Lunes a domingo, previa cita",
      location: "Cocoyoc",
      homeService: "Servicio a domicilio disponible",
      payment: "Pago: efectivo, transferencia y tarjeta. No se emite factura.",
      serviceSelection: "Servicio",
      dateTimeSelection: "Día, hora y lugar",
      personalInformation: "Información Personal",
      required: "Por favor elige un servicio y escribe tu nombre",
      socialTitle: "Síguenos",
      socialSubtitle: "Mantente al día con nuestras novedades y promociones",
      followInstagram: "Seguir en Instagram",
      followFacebook: "Seguir en Facebook",
      instagramDesc: "Resultados de clientes y consejos",
      facebookDesc: "Ve nuestros últimos tratamientos"
    }
  };

  const currentContent = content[lang];

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const handleBooking = () => {
    if (!selectedService || !formData.name.trim()) {
      alert(currentContent.required);
      return;
    }
    const service = services.find(s => s.id === selectedService);
    const where = location === 'cabin' ? currentContent.cabin : location === 'home' ? currentContent.home : '';
    const message = lang === 'es'
      ? `Hola, quiero agendar una cita 🌸

Nombre: ${formData.name}
Servicio que me interesa: ${service?.name.es ?? ''}
Día y hora de preferencia: ${preferredTime}
¿En cabina o a domicilio? ${where}${formData.notes ? `\nNotas: ${formData.notes}` : ''}`
      : `Hi, I'd like to book an appointment 🌸

Name: ${formData.name}
Service I'm interested in: ${service?.name.en ?? ''}
Preferred day and time: ${preferredTime}
In clinic or at home? ${where}${formData.notes ? `\nNotes: ${formData.notes}` : ''}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const handleWhatsAppBooking = () => {
    window.open(whatsappUrl(lang), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-spa-soft-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="w-24 h-1 bg-gradient-to-r from-punto-rosa-400 to-spa-green-400 mx-auto mb-6 rounded-full"></div>
          <h2 className="text-4xl md:text-5xl font-serif text-text-deep-800 mb-4">
            {currentContent.title}
          </h2>
          <p className="text-xl text-text-deep-600 max-w-3xl mx-auto">
            {currentContent.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left Column - Booking Form with Expandable Sections */}
          <div className="bg-white rounded-3xl shadow-lg border border-neutral-warm-200 overflow-hidden">
            <div className="p-8">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-text-deep-800 mb-2">
                  {currentContent.formTitle}
                </h3>
                <p className="text-text-deep-600">
                  {currentContent.formSubtitle}
                </p>
              </div>

              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {/* Service Selection Section */}
                <div className="border border-neutral-warm-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleSection('service')}
                    className="w-full p-4 bg-gradient-to-r from-punto-rosa-50 to-spa-green-50 hover:from-punto-rosa-100 hover:to-spa-green-100 transition-all duration-200 flex items-center justify-between"
                  >
                    <span className="font-semibold text-text-deep-800">{currentContent.serviceSelection}</span>
                    {activeSection === 'service' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                  {activeSection === 'service' && (
                    <div className="p-4 border-t border-neutral-warm-200">
                      <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                        {categories.map((cat) => (
                          <div key={cat.id}>
                            <p className="text-xs font-semibold uppercase tracking-wide text-text-deep-500 mb-2">{cat.name[lang]}</p>
                            <div className="space-y-2">
                              {services.filter((s) => s.category === cat.id).map((service) => (
                                <label
                                  key={service.id}
                                  className={`block p-3 border rounded-lg cursor-pointer transition-all duration-200 ${
                                    selectedService === service.id
                                      ? 'border-punto-rosa-500 bg-punto-rosa-50'
                                      : 'border-neutral-warm-200 hover:border-punto-rosa-300'
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name="service"
                                    value={service.id}
                                    checked={selectedService === service.id}
                                    onChange={(e) => setSelectedService(e.target.value)}
                                    className="sr-only"
                                  />
                                  <div className="flex justify-between items-center gap-3">
                                    <div>
                                      <h4 className="font-medium text-text-deep-800">{service.name[lang]}</h4>
                                      <p className="text-sm text-text-deep-600">{service.duration[lang]}</p>
                                    </div>
                                    <span className="font-medium text-punto-rosa-600 text-sm text-right">{priceText(service, lang)}</span>
                                  </div>
                                </label>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Date & Time Selection Section */}
                <div className="border border-neutral-warm-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleSection('datetime')}
                    className="w-full p-4 bg-gradient-to-r from-punto-rosa-50 to-spa-green-50 hover:from-punto-rosa-100 hover:to-spa-green-100 transition-all duration-200 flex items-center justify-between"
                  >
                    <span className="font-semibold text-text-deep-800">{currentContent.dateTimeSelection}</span>
                    {activeSection === 'datetime' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                  {activeSection === 'datetime' && (
                    <div className="p-4 border-t border-neutral-warm-200">
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="preferred-time" className="block text-sm font-medium text-text-deep-800 mb-2">
                            <Clock className="w-4 h-4 inline mr-2" />
                            {currentContent.preferredTime}
                          </label>
                          <input
                            id="preferred-time"
                            type="text"
                            placeholder={currentContent.preferredTimePlaceholder}
                            value={preferredTime}
                            onChange={(e) => setPreferredTime(e.target.value)}
                            className="w-full p-3 border border-neutral-warm-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-punto-rosa-500/50"
                          />
                        </div>

                        <div>
                          <p className="block text-sm font-medium text-text-deep-800 mb-2">{currentContent.where}</p>
                          <div className="grid grid-cols-2 gap-2">
                            {(['cabin', 'home'] as const).map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                aria-pressed={location === opt}
                                onClick={() => setLocation(opt)}
                                className={`p-3 text-sm border rounded-lg transition-all duration-200 ${
                                  location === opt
                                    ? 'border-punto-rosa-500 bg-punto-rosa-500 text-white'
                                    : 'border-neutral-warm-200 hover:border-punto-rosa-300'
                                }`}
                              >
                                {opt === 'cabin' ? currentContent.cabin : currentContent.home}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Personal Information Section */}
                <div className="border border-neutral-warm-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleSection('personal')}
                    className="w-full p-4 bg-gradient-to-r from-punto-rosa-50 to-spa-green-50 hover:from-punto-rosa-100 hover:to-spa-green-100 transition-all duration-200 flex items-center justify-between"
                  >
                    <span className="font-semibold text-text-deep-800">{currentContent.personalInformation}</span>
                    {activeSection === 'personal' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                  {activeSection === 'personal' && (
                    <div className="p-4 border-t border-neutral-warm-200">
                      <div className="space-y-4">
                        <input
                          type="text"
                          placeholder={currentContent.name}
                          aria-label={currentContent.name}
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full p-3 border border-neutral-warm-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-punto-rosa-500/50"
                        />

                        <textarea
                          placeholder={currentContent.notes}
                          value={formData.notes}
                          onChange={(e) => setFormData({...formData, notes: e.target.value})}
                          rows={3}
                          className="w-full p-3 border border-neutral-warm-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-punto-rosa-500/50 resize-none"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Booking Actions - Always Visible */}
              <div className="mt-6 space-y-3">
                <Button
                  onClick={handleBooking}
                  className="w-full hover:scale-105 text-white py-3 rounded-full font-medium transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl"
                  style={{
                    backgroundColor: '#e399a3'
                  }}
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  {currentContent.bookNow}
                </Button>

                <Button
                  onClick={handleWhatsAppBooking}
                  variant="outline"
                  className="w-full border-spa-green-500 text-spa-green-600 hover:border-spa-green-700 hover:scale-105 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {currentContent.whatsappBooking}
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column - Quick Contact & Social Media */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border border-neutral-warm-200">
              <h3 className="text-xl font-bold text-text-deep-800 mb-6">
                {currentContent.contactInfo}
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-punto-rosa-500 mr-3" />
                  <div>
                    <p className="font-medium text-text-deep-800">{PHONE_DISPLAY}</p>
                    <p className="text-sm text-text-deep-600">{currentContent.hours}</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-punto-rosa-500 mr-3" />
                  <p className="text-sm text-text-deep-600">{currentContent.location}</p>
                </div>

                <div className="flex items-center">
                  <User className="w-5 h-5 text-spa-green-500 mr-3" />
                  <p className="text-sm text-text-deep-600">{currentContent.homeService}</p>
                </div>

                <div className="flex items-center">
                  <CreditCard className="w-5 h-5 text-spa-green-500 mr-3" />
                  <p className="text-sm text-text-deep-600">{currentContent.payment}</p>
                </div>
              </div>
            </div>

            {/* Social Media & Quick Contact */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border border-neutral-warm-200">
              <h3 className="text-xl font-bold text-text-deep-800 mb-6">
                {currentContent.socialTitle}
              </h3>
              <p className="text-text-deep-600 mb-8 leading-relaxed">
                {currentContent.socialSubtitle}
              </p>

              <div className="space-y-4">
                <a
                  href="https://www.instagram.com/masajes_toque_rosa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-gradient-to-r from-punto-rosa-400 to-punto-rosa-600 rounded-lg transition-all duration-300 hover-scale group hover:from-punto-rosa-500 hover:to-punto-rosa-700 hover:shadow-xl text-white text-sm md:text-base font-medium leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[.98]"
                >
                  <Instagram className="w-6 h-6 md:w-7 md:h-7 text-white" />
                  <div className="flex-1">
                    <h4 className="text-base md:text-base font-medium text-white mb-1">
                      {currentContent.followInstagram}
                    </h4>
                    <p className="text-sm text-white/85">
                      {currentContent.instagramDesc}
                    </p>
                  </div>
                </a>

                <a
                  href="https://www.facebook.com/CentraldeEnfermeria.93?mibextid=wwXIfr&rdid=LXFIXAlXmJ7gbhhb&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CUeKS2d8y%2F%3Fmibextid%3DwwXIfr#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-white border border-punto-rosa-300 rounded-lg transition-all duration-300 hover-scale group hover:bg-punto-rosa-50 hover:border-punto-rosa-500 hover:shadow-xl text-punto-rosa-600 hover:text-punto-rosa-700 text-sm md:text-base font-medium leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[.98]"
                >
                  <Facebook className="w-6 h-6 md:w-7 md:h-7 text-punto-rosa-600 group-hover:text-punto-rosa-700" />
                  <div className="flex-1">
                    <h4 className="text-base md:text-base font-medium text-punto-rosa-700 mb-1">
                      {currentContent.followFacebook}
                    </h4>
                    <p className="text-sm text-punto-rosa-600/85">
                      {currentContent.facebookDesc}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection; 