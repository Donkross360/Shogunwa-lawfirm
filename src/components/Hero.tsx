import React from 'react';
import { ArrowRight, Scale } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-[80vh]">
          <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
            {/* Logo/Brand */}
            <div className="flex items-center justify-center lg:justify-start mb-8">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <Scale className="w-12 h-12 text-yellow-500" />
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">Shogunwa</span>
              <br />
              <span className="text-yellow-500">Abraham</span>
              <span className="text-white"> & Co.</span>
            </h1>

            {/* Tagline */}
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-2xl">
              Excellence in Legal Practice, Trusted Across Borders
            </p>

            {/* Description */}
            <p className="text-lg text-gray-400 mb-10 max-w-xl">
              Premier legal services combining traditional expertise with innovative solutions. 
              We deliver exceptional results for our clients across diverse practice areas.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#contact"
                className="group bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-8 py-4 rounded-full hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 font-semibold shadow-xl hover:shadow-2xl flex items-center justify-center"
              >
                Schedule Consultation
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a
                href="#about"
                className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300 font-semibold border border-white/20 hover:border-white/30"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Hero Image/Visual */}
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
                    <div className="text-yellow-500 text-2xl font-bold">25+</div>
                    <div className="text-gray-300 text-sm">Years Experience</div>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
                    <div className="text-yellow-500 text-2xl font-bold">500+</div>
                    <div className="text-gray-300 text-sm">Cases Won</div>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
                    <div className="text-yellow-500 text-2xl font-bold">2</div>
                    <div className="text-gray-300 text-sm">Office Locations</div>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
                    <div className="text-yellow-500 text-2xl font-bold">100%</div>
                    <div className="text-gray-300 text-sm">Client Satisfaction</div>
                  </div>
                </div>
                <div className="text-center text-gray-300">
                  Trusted Legal Excellence
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;