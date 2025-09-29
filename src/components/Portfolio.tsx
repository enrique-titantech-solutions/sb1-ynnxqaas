import React from 'react';
import { Trophy, TrendingUp, Shield, Clock } from 'lucide-react';

const Portfolio = () => {
  const caseStudies = [
    {
      title: "AI Workflow for Johannesburg Mining Firm",
      industry: "Mining",
      location: "Johannesburg",
      results: "300% Productivity Increase",
      description: "Implemented AI-driven predictive maintenance and resource optimization system that revolutionized operations.",
      metrics: [
        { label: "Productivity Boost", value: "300%" },
        { label: "Cost Savings", value: "R2.5M" },
        { label: "Downtime Reduced", value: "75%" }
      ],
      testimonial: "Titantech transformed our operations beyond expectations. We're now the most efficient mine in the region.",
      client: "Mining Director, Johannesburg"
    },
    {
      title: "AI Chatbot for Cape Town Tourism Agency",
      industry: "Tourism",
      location: "Cape Town",
      results: "500% Lead Increase",
      description: "Multi-language AI chatbot handling inquiries in English, Afrikaans, and Zulu with local cultural understanding.",
      metrics: [
        { label: "Lead Generation", value: "500%" },
        { label: "Response Time", value: "24/7" },
        { label: "Customer Satisfaction", value: "95%" }
      ],
      testimonial: "Our international bookings skyrocketed. The AI understands local culture better than most humans!",
      client: "Tourism Manager, Cape Town"
    },
    {
      title: "Financial AI Assistant for Durban Bank",
      industry: "Finance",
      location: "Durban",
      results: "60% Processing Speed",
      description: "Automated loan processing and risk assessment system compliant with South African banking regulations.",
      metrics: [
        { label: "Processing Speed", value: "60% Faster" },
        { label: "Accuracy Rate", value: "99.7%" },
        { label: "Compliance Score", value: "100%" }
      ],
      testimonial: "Regulatory compliance made simple. Our loan approvals are faster and more accurate than ever.",
      client: "Operations Director, Durban"
    },
    {
      title: "Content AI for Pretoria Tech Startup",
      industry: "Technology",
      location: "Pretoria",
      results: "800% Content Output",
      description: "AI-powered content creation system generating blogs, social media, and marketing materials at scale.",
      metrics: [
        { label: "Content Output", value: "800%" },
        { label: "Engagement Rate", value: "250%" },
        { label: "Time Saved", value: "30hrs/week" }
      ],
      testimonial: "We went from struggling with content to leading our industry in thought leadership.",
      client: "CEO, Pretoria Tech Hub"
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Trophy className="h-12 w-12 text-gold mr-4" />
            <h2 className="text-4xl sm:text-5xl font-bold text-black">
              Victories in the <span className="text-gold">Digital Battlefield</span>
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results from real South African businesses. See how our AI solutions 
            have conquered challenges across mining, finance, tourism, and technology sectors.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="space-y-16">
          {caseStudies.map((study, index) => (
            <div key={index} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              {/* Content */}
              <div className="lg:w-1/2 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Shield className="h-6 w-6 text-gold" />
                    <span className="text-sm font-semibold text-gold uppercase tracking-wider">
                      {study.industry} • {study.location}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold text-black mb-4">{study.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{study.description}</p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  {study.metrics.map((metric, idx) => (
                    <div key={idx} className="text-center p-4 bg-white rounded-lg border border-gray-200">
                      <div className="text-2xl font-bold text-gold mb-1">{metric.value}</div>
                      <div className="text-sm text-gray-500">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* Testimonial */}
                <div className="bg-white p-6 rounded-lg border-l-4 border-gold shadow-sm">
                  <p className="text-gray-700 italic mb-3">"{study.testimonial}"</p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center mr-3">
                      <Trophy className="h-5 w-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-semibold text-black">{study.client}</p>
                      <p className="text-sm text-gray-500">{study.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual */}
              <div className="lg:w-1/2">
                <div className="bg-gradient-to-br from-black to-gray-800 rounded-2xl p-8 text-center">
                  <div className="mb-6">
                    <TrendingUp className="h-20 w-20 text-gold mx-auto mb-4" />
                    <h4 className="text-2xl font-bold text-white mb-2">Battle Result</h4>
                  </div>
                  <div className="text-4xl font-bold text-gold mb-2">{study.results}</div>
                  <p className="text-gray-300">Victory Achieved</p>
                  
                  {/* Additional Stats */}
                  <div className="mt-8 pt-6 border-t border-gray-600">
                    <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>6 months ROI</span>
                      </div>
                      <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <Shield className="h-4 w-4" />
                        <span>Enterprise Grade</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-black rounded-2xl p-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to be Our Next <span className="text-gold">Success Story</span>?
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Join the ranks of South African businesses that have achieved remarkable results with our AI solutions.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center bg-gold text-black px-8 py-4 rounded-lg text-lg font-bold hover:bg-gold/90 transition-all duration-300 transform hover:scale-105"
            >
              Start Your Victory
              <Trophy className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;