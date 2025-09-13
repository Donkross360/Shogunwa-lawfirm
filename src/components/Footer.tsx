import React from 'react';
import { Scale, MapPin, Phone, Mail, Linkedin, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Practice Areas', href: '#practice-areas' },
    { name: 'Our Team', href: '#team' },
    { name: 'Locations', href: '#locations' },
    { name: 'Contact', href: '#contact' }
  ];

  const practiceAreas = [
    { name: 'Legal Practitioners', href: '#practice-areas' },
    { name: 'Real Estate Law', href: '#practice-areas' },
    { name: 'Intellectual Property', href: '#practice-areas' },
    { name: 'Immigration Law', href: '#practice-areas' },
    { name: 'Corporate Law', href: '#practice-areas' }
  ];

  const socialLinks = [
    { icon: Linkedin, href: '#', name: 'LinkedIn' },
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Facebook, href: '#', name: 'Facebook' }
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 w-10 h-10 rounded-lg flex items-center justify-center mr-3">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xl font-bold">
                  <span className="text-yellow-500">Shogunwa Abraham</span>
                  <br />
                  <span className="text-white">& Co.</span>
                </div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Excellence in Legal Practice, Trusted Across Borders. Premier legal services combining traditional expertise with innovative solutions.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="bg-white/10 hover:bg-yellow-500 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-yellow-500 transition-colors duration-300 flex items-center group"
                  >
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="text-xl font-bold mb-6">Practice Areas</h3>
            <ul className="space-y-3">
              {practiceAreas.map((area, index) => (
                <li key={index}>
                  <a
                    href={area.href}
                    className="text-gray-300 hover:text-yellow-500 transition-colors duration-300 flex items-center group"
                  >
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    {area.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-sm">Lagos Office</div>
                  <div className="text-gray-300 text-sm">Tafawa Balewa Square, Lagos</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-sm">Warri Office</div>
                  <div className="text-gray-300 text-sm">Ginuwa Road, Warri</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                <div className="space-y-1">
                  <a href="tel:08023035204" className="text-gray-300 hover:text-yellow-500 transition-colors duration-300 block text-sm">
                    08023035204
                  </a>
                  <a href="tel:08057744647" className="text-gray-300 hover:text-yellow-500 transition-colors duration-300 block text-sm">
                    08057744647
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                <a href="mailto:info@shogunwaabraham.com" className="text-gray-300 hover:text-yellow-500 transition-colors duration-300 text-sm">
                  info@shogunwaabraham.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Shogunwa Abraham & Co. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                Legal Notice
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;