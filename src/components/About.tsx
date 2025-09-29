import React from 'react';
import { Shield, Award, Users, Target } from 'lucide-react';

const About = () => {
  const milestones = [
    {
      year: "2023",
      title: "Founded",
      description: "Born from The Real World teachings and Greek warrior principles"
    },
    {
      year: "2024",
      title: "First Victories",
      description: "50+ South African businesses transformed with AI solutions"
    },
    {
      year: "2025",
      title: "Market Leader",
      description: "Recognized as Pretoria's leading AI consulting firm"
    },
    {
      year: "Future",
      title: "Continental Expansion",
      description: "Bringing AI excellence across Africa"
    }
  ];

  const values = [
    {
      icon: Shield,
      title: "Strength in Innovation",
      description: "We forge cutting-edge AI solutions that withstand market challenges"
    },
    {
      icon: Award,
      title: "Honor in Delivery",
      description: "Every project is delivered with integrity and excellence"
    },
    {
      icon: Users,
      title: "Loyalty to Clients",
      description: "Your success is our victory - we fight alongside you"
    },
    {
      icon: Target,
      title: "Simplicity in Execution",
      description: "Complex AI made simple, following Apple's design philosophy"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-black mb-6">
            Forged by <span className="text-gold">Warriors</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Born from Andrew Tate's The Real World teachings and Greek warrior spirit, 
            Titantech equips South African businesses with AI to conquer their markets. 
            Our mission: Strength in innovation, loyalty to clients, honor in delivery, 
            simplicity in execution.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold/20 transition-colors duration-300">
                  <IconComponent className="h-10 w-10 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-black mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            );
          })}
        </div>

        {/* Team Section */}
        <div className="bg-gray-50 rounded-2xl p-12 mb-20">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-black mb-12 text-center">Meet Our Leader</h3>
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/3">
                <div className="w-48 h-48 bg-gradient-to-br from-gold to-yellow-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-6xl font-bold text-black">EC</span>
                </div>
              </div>
              <div className="lg:w-2/3 text-center lg:text-left">
                <h4 className="text-2xl font-bold text-black mb-2">Enrique Caixeiro</h4>
                <p className="text-gold font-semibold mb-4">Project Manager & Strategic Consultant</p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  A warrior in the digital battlefield, Enrique leads Titantech Solutions with the 
                  principles of honor and excellence. Forged in The Real World community, he brings 
                  strategic thinking and unwavering commitment to every client conquest.
                </p>
                <div className="space-y-2 text-sm text-gray-500">
                  <p>📞 +27 60 756 2608</p>
                  <p>✉️ enrique.caixeiro@gmail.com</p>
                  <p>📍 Pretoria, South Africa</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h3 className="text-3xl font-bold text-black mb-12 text-center">Our Journey</h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gold/20"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                    <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-100">
                      <h4 className="text-xl font-bold text-black mb-2">{milestone.title}</h4>
                      <p className="text-gold font-semibold mb-3">{milestone.year}</p>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="w-6 h-6 bg-gold rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;