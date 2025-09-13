import React from 'react';
import { Scale, Home, FileText, Globe2, Users } from 'lucide-react';

const PracticeAreas = () => {
  const practiceAreas = [
    {
      icon: Scale,
      title: 'Legal Practitioners',
      description: 'Comprehensive legal representation across civil, criminal, and commercial matters with proven expertise.',
      features: ['Civil Litigation', 'Criminal Defense', 'Contract Law', 'Dispute Resolution']
    },
    {
      icon: Home,
      title: 'Real Estate Law',
      description: 'Complete real estate legal services from property acquisition to complex commercial transactions.',
      features: ['Property Acquisition', 'Title Verification', 'Lease Agreements', 'Real Estate Litigation']
    },
    {
      icon: FileText,
      title: 'Intellectual Property',
      description: 'Protecting your innovations with comprehensive patent and trademark legal services.',
      features: ['Patent Registration', 'Trademark Protection', 'IP Litigation', 'Copyright Law']
    },
    {
      icon: Globe2,
      title: 'Immigration Law',
      description: 'Expert immigration guidance for individuals and businesses navigating complex visa processes.',
      features: ['Visa Applications', 'Work Permits', 'Permanent Residency', 'Citizenship Matters']
    },
    {
      icon: Users,
      title: 'Corporate Law',
      description: 'Strategic business legal counsel from startup formation to complex mergers and acquisitions.',
      features: ['Business Formation', 'Corporate Governance', 'M&A Transactions', 'Regulatory Compliance']
    }
  ];

  return (
    <section id="practice-areas" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Our <span className="text-yellow-500">Practice Areas</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive legal expertise across diverse practice areas to serve all your legal needs
          </p>
        </div>

        {/* Practice Areas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practiceAreas.map((area, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-yellow-500/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Icon */}
              <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <area.icon className="w-8 h-8 text-white" />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-yellow-500 transition-colors duration-300">
                {area.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 mb-6 leading-relaxed">
                {area.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {area.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-400">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <a
                  href="#contact"
                  className="text-yellow-500 hover:text-yellow-400 font-semibold transition-colors duration-300 flex items-center group-hover:translate-x-2"
                >
                  Learn More →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">
              Need Legal Assistance?
            </h3>
            <p className="text-xl text-gray-300 mb-6">
              Our experienced attorneys are ready to provide expert guidance for your legal matters.
            </p>
            <a
              href="#contact"
              className="inline-block bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-8 py-4 rounded-full hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 font-semibold shadow-xl hover:shadow-2xl"
            >
              Schedule a Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;