import React from 'react';
import { Award, Users, Globe, Shield } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'Decades of proven legal expertise across diverse practice areas'
    },
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'Personalized attention and tailored legal solutions for every client'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'International perspective with deep local market knowledge'
    },
    {
      icon: Shield,
      title: 'Trusted Counsel',
      description: 'Unwavering commitment to protecting our clients\' interests'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
            About <span className="text-yellow-500">Our Firm</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Built on a foundation of integrity, expertise, and unwavering dedication to our clients' success
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-slate-800 mb-6">
              Leading Legal Excellence Since 1998
            </h3>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Shogunwa Abraham & Co. stands as a beacon of legal excellence, representing 
              clients across Nigeria and internationally. Our firm combines traditional legal 
              wisdom with innovative approaches to deliver exceptional results.
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              With offices strategically located in Lagos and Warri, we serve as trusted 
              advisors to individuals, corporations, and government entities. Our diverse 
              team of experienced attorneys brings deep expertise across multiple practice areas.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-yellow-500">
                <div className="font-semibold text-slate-800">Founded</div>
                <div className="text-2xl font-bold text-yellow-600">1998</div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-yellow-500">
                <div className="font-semibold text-slate-800">Attorneys</div>
                <div className="text-2xl font-bold text-yellow-600">15+</div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-yellow-500">
                <div className="font-semibold text-slate-800">Practice Areas</div>
                <div className="text-2xl font-bold text-yellow-600">5</div>
              </div>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="relative">
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-gray-200">
              <img
                src="https://images.pexels.com/photos/5668882/pexels-photo-5668882.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Professional law office"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-6 rounded-2xl shadow-xl">
                <div className="text-2xl font-bold">25+</div>
                <div className="text-sm opacity-90">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;