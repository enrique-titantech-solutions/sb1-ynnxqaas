import React from 'react';
import { ArrowRight, Shield, Users, Target } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gold rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/20 rounded-full blur-3xl"></div>
        </div>
        {/* Subtle Greek Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M30 0L30 60M0 30L60 30'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Hero Content */}
        <div className="space-y-8">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
            <span className="block text-white mb-4">Dominate the</span>
            <span className="block text-gold">Digital Arena</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Titantech Solutions: AI consulting, chatbots, workflows, lead generation, websites, 
            and AI-powered content creation for <span className="text-gold font-semibold">South African conquerors</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <a
              href="#contact"
              className="bg-gold text-black px-8 py-4 rounded-lg text-lg font-bold hover:bg-gold/90 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2"
            >
              Get Your Free AI Strategy Session
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="#services"
              className="border-2 border-gold text-gold px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gold hover:text-black transition-all duration-300"
            >
              Explore Our Arsenal
            </a>
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-20 pt-20 border-t border-gray-700">
          <div className="text-center space-y-2">
            <Shield className="h-12 w-12 text-gold mx-auto" />
            <h3 className="text-3xl font-bold text-white">50+</h3>
            <p className="text-gray-300">SA Businesses Conquered</p>
          </div>
          <div className="text-center space-y-2">
            <Users className="h-12 w-12 text-gold mx-auto" />
            <h3 className="text-3xl font-bold text-white">300%</h3>
            <p className="text-gray-300">Average Productivity Increase</p>
          </div>
          <div className="text-center space-y-2">
            <Target className="h-12 w-12 text-gold mx-auto" />
            <h3 className="text-3xl font-bold text-white">24/7</h3>
            <p className="text-gray-300">AI-Powered Support</p>
          </div>
        </div>
      </div>

      {/* Newsletter Signup */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-md px-4">
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-gold/20">
          <h3 className="text-white font-semibold mb-3 text-center">Join the Digital Conquest</h3>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-gray-600 focus:border-gold focus:outline-none"
            />
            <button className="bg-gold text-black px-4 py-2 rounded-lg font-semibold hover:bg-gold/90 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;