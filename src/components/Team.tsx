import React from 'react';
import { Linkedin, Mail, Phone } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: 'Shogunwa Abraham',
      role: 'Senior Partner & Founder',
      specialty: 'Corporate Law & Litigation',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      description: 'Leading expert in corporate law with over 25 years of experience in complex litigation and business transactions.',
      email: 'shogunwa@shogunwaabraham.com',
      linkedin: '#'
    },
    {
      name: 'Adunola Abraham',
      role: 'Managing Partner',
      specialty: 'Real Estate & Property Law',
      image: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      description: 'Specialized in real estate transactions and property law with extensive experience in commercial developments.',
      email: 'adunola@shogunwaabraham.com',
      linkedin: '#'
    },
    {
      name: 'Barrister Johnson Okoro',
      role: 'Senior Associate',
      specialty: 'Immigration & International Law',
      image: 'https://images.pexels.com/photos/3777946/pexels-photo-3777946.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      description: 'Expert in immigration law and international legal matters with a track record of successful visa applications.',
      email: 'johnson@shogunwaabraham.com',
      linkedin: '#'
    },
    {
      name: 'Dr. Sarah Okafor',
      role: 'Partner',
      specialty: 'Intellectual Property',
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      description: 'Leading authority on intellectual property law with expertise in patents, trademarks, and copyright protection.',
      email: 'sarah@shogunwaabraham.com',
      linkedin: '#'
    }
  ];

  return (
    <section id="team" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
            Our <span className="text-yellow-500">Expert Team</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet our distinguished attorneys who bring decades of combined experience and proven expertise
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2">{member.name}</h3>
                <div className="text-yellow-600 font-semibold mb-1">{member.role}</div>
                <div className="text-sm text-gray-500 mb-3">{member.specialty}</div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {member.description}
                </p>

                {/* Contact Icons */}
                <div className="flex space-x-3 pt-4 border-t border-gray-100">
                  <a
                    href={`mailto:${member.email}`}
                    className="bg-gray-100 hover:bg-yellow-500 text-gray-600 hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={member.linkedin}
                    className="bg-gray-100 hover:bg-yellow-500 text-gray-600 hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="tel:08023035204"
                    className="bg-gray-100 hover:bg-yellow-500 text-gray-600 hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-gray-200 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-slate-800 mb-4">
              Ready to Work With Our Team?
            </h3>
            <p className="text-xl text-gray-600 mb-6">
              Connect with our experienced attorneys for personalized legal guidance
            </p>
            <a
              href="#contact"
              className="inline-block bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-8 py-4 rounded-full hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 font-semibold shadow-xl hover:shadow-2xl"
            >
              Schedule a Meeting
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;