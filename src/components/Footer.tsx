import React from 'react';
import { Shield, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const footerSections = {
    services: [
      "AI Consulting",
      "AI Chatbots", 
      "AI Workflows",
      "Lead Generation",
      "Website Development",
      "Content Creation"
    ],
    company: [
      "About Us",
      "Our Team",
      "Case Studies",
      "Blog",
      "Careers",
      "Contact"
    ],
    resources: [
      "AI Strategy Guide",
      "Industry Reports",
      "Whitepapers", 
      "Webinars",
      "Documentation",
      "Support"
    ]
  };

  return (
    <footer className="bg-black text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <img 
                src="/titantech-logo white and black.png" 
                alt="Titantech Solutions" 
                className="h-12 w-12"
              />
              <span className="text-xl font-bold">Titantech Solutions</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Empowering South African businesses with AI solutions. Strength in innovation, 
              loyalty to clients, honor in delivery, simplicity in execution.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-gold" />
                <span>+27 60 756 2608</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-gold" />
                <span>enrique.caixeiro@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-gold" />
                <span>Pretoria, South Africa</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-gold">Services</h3>
            <ul className="space-y-3">
              {footerSections.services.map((item, index) => (
                <li key={index}>
                  <a 
                    href="#services" 
                    className="text-gray-300 hover:text-gold transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-gold">Company</h3>
            <ul className="space-y-3">
              {footerSections.company.map((item, index) => (
                <li key={index}>
                  <a 
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-300 hover:text-gold transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-gold">Resources</h3>
            <ul className="space-y-3">
              {footerSections.resources.map((item, index) => (
                <li key={index}>
                  <a 
                    href="#resources" 
                    className="text-gray-300 hover:text-gold transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">
              Join the <span className="text-gold">Digital Conquest</span>
            </h3>
            <p className="text-gray-300 mb-6">
              Get exclusive insights, AI strategies, and industry updates delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-gold focus:outline-none"
              />
              <button className="bg-gold text-black px-6 py-3 rounded-lg font-semibold hover:bg-gold/90 transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex space-x-6">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gold hover:text-black transition-all duration-200"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gold hover:text-black transition-all duration-200"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:enrique.caixeiro@gmail.com"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gold hover:text-black transition-all duration-200"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 text-sm text-gray-400">
              <a href="#privacy" className="hover:text-gold transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#terms" className="hover:text-gold transition-colors duration-200">
                Terms of Service
              </a>
              <span>© 2024 Titantech Solutions. All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Tagline */}
      <div className="bg-gold py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-black font-bold text-lg">
            Forged by Warriors • Built for Conquerors • Powered by AI
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;