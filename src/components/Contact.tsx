import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Calendar, Award } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    service: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+27 60 756 2608",
      href: "tel:+27607562608"
    },
    {
      icon: Mail,
      label: "Email",
      value: "enrique.caixeiro@gmail.com",
      href: "mailto:enrique.caixeiro@gmail.com"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Pretoria, South Africa",
      href: "#"
    }
  ];

  const services = [
    "AI Consulting",
    "AI Chatbots",
    "AI Workflows",
    "Lead Generation",
    "Website Development",
    "Content Creation"
  ];

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-black mb-6">
            Join the <span className="text-gold">Conquest</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to transform your business with AI? Contact us today and take the first step 
            towards digital domination in the South African market.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-black mb-2">Get Your Free Strategy Session</h3>
              <p className="text-gray-600">
                Fill out the form below and we'll contact you within 24 hours to discuss your AI transformation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all duration-200"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all duration-200"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all duration-200"
                  placeholder="Enter your company name"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                  Service of Interest
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all duration-200"
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all duration-200 resize-none"
                  placeholder="Tell us about your business challenges and goals..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gold text-black py-4 rounded-lg font-bold text-lg hover:bg-gold/90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Send Message
                <Send className="h-5 w-5" />
              </button>
            </form>
          </div>

          {/* Contact Information & Map */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <a
                    key={index}
                    href={info.href}
                    className="bg-white rounded-lg p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                      <IconComponent className="h-6 w-6 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-black">{info.label}</h4>
                      <p className="text-gray-600">{info.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Special Offers */}
            <div className="bg-black rounded-2xl p-8 text-center">
              <Award className="h-12 w-12 text-gold mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">Limited Time Offer</h3>
              <p className="text-gray-300 mb-6">
                Book your free AI strategy session this month and receive a complimentary 
                AI readiness audit worth R5,000.
              </p>
              <div className="flex items-center justify-center gap-2 text-gold font-semibold">
                <Calendar className="h-5 w-5" />
                <span>Valid until March 31, 2024</span>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-xl font-bold text-black mb-4">Our Location</h3>
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-gold mx-auto mb-2" />
                  <p className="text-gray-600 font-medium">Pretoria, South Africa</p>
                  <p className="text-sm text-gray-500">Serving businesses nationwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-gold to-yellow-600 rounded-2xl p-12 text-black">
            <h3 className="text-3xl font-bold mb-4">Ready to Conquer Your Market?</h3>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Join the ranks of successful South African businesses that have transformed 
              their operations with our AI solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+27607562608"
                className="bg-black text-white px-8 py-4 rounded-lg font-bold hover:bg-gray-900 transition-colors duration-200"
              >
                Call Now: +27 60 756 2608
              </a>
              <a
                href="mailto:enrique.caixeiro@gmail.com"
                className="border-2 border-black text-black px-8 py-4 rounded-lg font-bold hover:bg-black hover:text-white transition-all duration-200"
              >
                Email Us Today
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;