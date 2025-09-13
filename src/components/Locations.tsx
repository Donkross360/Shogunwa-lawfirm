import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Locations = () => {
  const offices = [
    {
      city: 'Lagos Office',
      address: 'Tafawa Balewa Square, Lagos Island, Lagos State',
      phone: '08023035204',
      email: 'lagos@shogunwaabraham.com',
      hours: 'Mon - Fri: 8:00 AM - 6:00 PM',
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7851094069437!2d3.3792057!3d6.4273516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf4d8c6b4fcdb%3A0x8c4b0bda9b0b0b0b!2sTafawa%20Balewa%20Square%2C%20Lagos%20Island!5e0!3m2!1sen!2sng!4v1640000000000!5m2!1sen!2sng'
    },
    {
      city: 'Warri Office',
      address: 'Ginuwa Road, Warri, Delta State',
      phone: '08057744647',
      email: 'warri@shogunwaabraham.com',
      hours: 'Mon - Fri: 8:00 AM - 5:00 PM',
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.234567890123!2d5.5161157!3d5.5161157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf4d8c6b4fcdb%3A0x8c4b0bda9b0b0b0b!2sGinuwa%20Road%2C%20Warri!5e0!3m2!1sen!2sng!4v1640000000000!5m2!1sen!2sng'
    }
  ];

  return (
    <section className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Our <span className="text-yellow-500">Locations</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Strategically located offices to serve our clients across Nigeria
          </p>
        </div>

        {/* Offices Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {offices.map((office, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-yellow-500/30 transition-all duration-300 hover:shadow-2xl"
            >
              {/* Map */}
              <div className="h-64 bg-gray-800 relative">
                <iframe
                  src={office.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-t-2xl"
                ></iframe>
              </div>

              {/* Office Info */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6">{office.city}</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="bg-yellow-500 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">Address</div>
                      <div className="text-gray-300">{office.address}</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-yellow-500 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">Phone</div>
                      <a
                        href={`tel:${office.phone}`}
                        className="text-yellow-400 hover:text-yellow-300 transition-colors duration-300"
                      >
                        {office.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-yellow-500 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">Email</div>
                      <a
                        href={`mailto:${office.email}`}
                        className="text-yellow-400 hover:text-yellow-300 transition-colors duration-300"
                      >
                        {office.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-yellow-500 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">Office Hours</div>
                      <div className="text-gray-300">{office.hours}</div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <a
                    href={`tel:${office.phone}`}
                    className="flex-1 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-6 py-3 rounded-lg hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 font-semibold text-center"
                  >
                    Call Now
                  </a>
                  <a
                    href={`mailto:${office.email}`}
                    className="flex-1 bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-lg hover:bg-white/20 transition-all duration-300 font-semibold text-center border border-white/20"
                  >
                    Email Us
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Locations;