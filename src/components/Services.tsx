import React from 'react';
import { Shield, Sword, Crown, Users, Globe, PenTool, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Shield,
      title: "AI Consulting",
      description: "Expert strategies for SA businesses, from audits to implementation, tailored for local regulations and market conditions.",
      features: ["Strategic AI Roadmaps", "Compliance & Regulations", "ROI Analysis", "Implementation Support"]
    },
    {
      icon: Users,
      title: "AI Chatbots",
      description: "Custom bots for 24/7 customer engagement, integrated with SA platforms like WhatsApp and local payment systems.",
      features: ["WhatsApp Integration", "Multi-language Support", "Local Payment Systems", "Analytics Dashboard"]
    },
    {
      icon: Sword,
      title: "AI Workflows",
      description: "Automate operations to boost efficiency by 50%, resilient to load-shedding and designed for SA infrastructure.",
      features: ["Process Automation", "Load-shedding Resilience", "Cloud Integration", "Performance Monitoring"]
    },
    {
      icon: Crown,
      title: "Lead Generation",
      description: "AI-driven tools to capture and nurture leads in the South African market, optimized for local buying behaviors.",
      features: ["Local Market Targeting", "Multi-channel Campaigns", "Lead Scoring", "CRM Integration"]
    },
    {
      icon: Globe,
      title: "Website Development",
      description: "Build responsive sites with AI features, optimized for SA SEO and local search patterns.",
      features: ["Mobile-first Design", "Local SEO", "AI Integration", "Fast Loading"]
    },
    {
      icon: PenTool,
      title: "Content Creation",
      description: "AI-enhanced blogs, videos, and social content for brands, tailored for South African audiences and culture.",
      features: ["Multi-language Content", "Cultural Adaptation", "SEO Optimization", "Brand Consistency"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-black mb-6">
            Our <span className="text-gold">Arsenal</span> of Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Battle-tested AI solutions designed specifically for South African businesses. 
            Each service is crafted with the warrior principles of strength, honor, and excellence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 hover:border-gold/20"
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gold/10 rounded-lg flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                    <IconComponent className="h-8 w-8 text-gold" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-black mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-500">
                      <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-900 transition-colors duration-200 flex items-center justify-center gap-2 group">
                  Learn More
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-black rounded-2xl p-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to <span className="text-gold">Conquer</span> Your Market?
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Join the ranks of successful South African businesses that have transformed 
              their operations with our AI solutions.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center bg-gold text-black px-8 py-4 rounded-lg text-lg font-bold hover:bg-gold/90 transition-all duration-300 transform hover:scale-105"
            >
              Start Your Conquest
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;