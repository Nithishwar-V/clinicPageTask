import React, { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, Clock, Calendar, Heart, Stethoscope, Users, Award, Baby, Flower2, Shield, Instagram, Youtube, Facebook } from 'lucide-react';

export default function ClinicalWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-pink-600 to-purple-700 shadow-md fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <Flower2 className="h-10 w-10 text-white" />
              <span className="ml-2 text-2xl font-bold text-white">Blossom Women's Care</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-white hover:text-pink-200 transition font-medium">Home</a>
              <a href="#about" className="text-white hover:text-pink-200 transition font-medium">About</a>
              <a href="#services" className="text-white hover:text-pink-200 transition font-medium">Services</a>
              <a href="#contact" className="text-white hover:text-pink-200 transition font-medium">Contact</a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-purple-800 border-t border-purple-600">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-white hover:bg-purple-700 rounded">Home</a>
              <a href="#about" className="block px-3 py-2 text-white hover:bg-purple-700 rounded">About</a>
              <a href="#services" className="block px-3 py-2 text-white hover:bg-purple-700 rounded">Services</a>
              <a href="#contact" className="block px-3 py-2 text-white hover:bg-purple-700 rounded">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-pink-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-400 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative">
          <div className="text-center">
            <p className="text-pink-600 font-semibold text-lg mb-4">Blossom Women's Care</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800 leading-tight">
              Comprehensive Women's Healthcare,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">
                From Adolescence to Golden Years
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-600 max-w-3xl mx-auto">
              Empowering Women Through Every Life Stage
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105">
                Schedule Visit
              </a>
              <a href="tel:+919876543210" className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all border-2 border-purple-600">
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Why Choose Blossom Women's Care?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-8 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl hover:shadow-xl transition">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Heart className="h-10 w-10 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Evidence-Based Care</h3>
              <p className="text-gray-600">We combine the latest medical research with compassionate, individualized treatment approaches</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl hover:shadow-xl transition">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Shield className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Complete Women's Wellness</h3>
              <p className="text-gray-600">From preventive care to advanced treatments, we support women through every phase of life</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl hover:shadow-xl transition">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Users className="h-10 w-10 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Your Partner in Health</h3>
              <p className="text-gray-600">We believe in empowering you with knowledge and involving you in every healthcare decision</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <div className="w-full h-96 bg-gradient-to-br from-pink-200 to-purple-300 rounded-xl flex items-center justify-center">
                  <Stethoscope className="h-32 w-32 text-white opacity-50" />
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <p className="text-pink-600 font-semibold mb-2">MEET OUR SPECIALIST</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Dr. Priya Sharma
              </h2>
              <p className="text-gray-700 font-medium mb-4">
                Obstetrics, Gynecology & Reproductive Medicine Specialist
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                With over 15 years of dedicated experience in women's healthcare, Dr. Sharma brings a unique combination of medical excellence and genuine compassion to her practice. She completed her medical education at prestigious institutions and has received specialized training in reproductive endocrinology.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Her areas of expertise include high-risk pregnancy management, reproductive health disorders, minimally invasive gynecologic surgery, and fertility enhancement. Dr. Sharma is committed to providing patient-centered care that respects each woman's individual needs and preferences.
              </p>
              <a href="#contact" className="inline-block bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-xl transition-all">
                Schedule Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Specialized Services</h2>
            <p className="text-gray-600 text-lg">Dedicated care tailored to women's unique health needs</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { 
                title: 'Reproductive Health Assessment', 
                desc: 'Complete fertility evaluation and personalized reproductive health planning for individuals and couples',
                icon: Heart
              },
              { 
                title: 'Family Planning Consultation', 
                desc: 'Expert guidance on contraceptive options and preparing for a healthy pregnancy journey',
                icon: Users
              },
              { 
                title: 'Fertility Enhancement Programs', 
                desc: 'Hormonal treatments and monitored cycles to optimize natural conception opportunities',
                icon: Baby
              },
              { 
                title: 'Advanced Surgical Care', 
                desc: 'Keyhole surgery techniques for diagnosis and treatment with minimal recovery time',
                icon: Stethoscope
              },
              { 
                title: 'Uterine Health Services', 
                desc: 'Diagnostic and therapeutic procedures for comprehensive uterine wellness',
                icon: Award
              },
              { 
                title: 'Hormonal Balance Therapy', 
                desc: 'Comprehensive management of hormonal imbalances and metabolic concerns',
                icon: Shield
              },
              { 
                title: 'Complete Gynecological Care', 
                desc: 'Full spectrum of preventive and therapeutic services for reproductive wellness',
                icon: Stethoscope
              },
              { 
                title: 'Cycle Regulation Treatment', 
                desc: 'Expert care for menstrual irregularities and associated symptoms',
                icon: Calendar
              },
              { 
                title: 'Future Family Planning', 
                desc: 'Modern options for preserving reproductive potential for future use',
                icon: Heart
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 rounded-xl hover:shadow-xl transition-all group border border-pink-100">
                <service.icon className="h-12 w-12 text-pink-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-pink-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Supporting Your Wellness Journey
          </h2>
          <p className="text-xl mb-8 text-pink-100">
            From preventive care to specialized treatment, we're here to provide expert guidance and compassionate support at every milestone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+919876543210" className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105">
              📞 +91-9876 5432 10
            </a>
            <a href="#contact" className="bg-purple-800 text-white px-8 py-4 rounded-full font-semibold hover:bg-purple-900 transition-all border-2 border-white">
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Connect With Us</h2>
            <p className="text-gray-600 text-lg">We're here to answer your questions and schedule your visit</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-8 rounded-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-lg focus:outline-none focus:border-purple-600 bg-white"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-lg focus:outline-none focus:border-purple-600 bg-white"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-lg focus:outline-none focus:border-purple-600 bg-white"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-lg focus:outline-none focus:border-purple-600 bg-white"
                    placeholder="Tell us about your needs..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="flex items-start space-x-4 p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl">
                <div className="bg-white p-3 rounded-full shadow-md">
                  <Phone className="h-6 w-6 text-pink-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2 text-lg">Phone Number</h3>
                  <p className="text-gray-600 text-lg">+91-9876 5432 10</p>
                  <p className="text-gray-500 text-sm mt-1">Available during clinic hours</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl">
                <div className="bg-white p-3 rounded-full shadow-md">
                  <Mail className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2 text-lg">Email Address</h3>
                  <p className="text-gray-600">care@blossomwomens.com</p>
                  <p className="text-gray-500 text-sm mt-1">We respond within 24 hours</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl">
                <div className="bg-white p-3 rounded-full shadow-md">
                  <MapPin className="h-6 w-6 text-pink-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2 text-lg">Clinic Location</h3>
                  <p className="text-gray-600">456 Healthcare Plaza<br />3rd Floor, Wing B<br />Mumbai, Maharashtra 400001</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl">
                <div className="bg-white p-3 rounded-full shadow-md">
                  <Clock className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2 text-lg">Consultation Hours</h3>
                  <p className="text-gray-600">
                    Monday - Friday: 10:00 AM - 7:00 PM<br />
                    Saturday: 10:00 AM - 3:00 PM<br />
                    Sunday: Appointment Only
                  </p>
                </div>
              </div>

              <div className="text-center p-6 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl text-white">
                <p className="italic text-lg">
                  "Women are the real architects of society."<br />
                  <span className="text-sm text-pink-100 mt-2 block">- Harriet Beecher Stowe</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-900 to-pink-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <Flower2 className="h-8 w-8 text-pink-300" />
                <span className="ml-2 text-xl font-bold">Blossom Women's Care</span>
              </div>
              <p className="text-pink-200">
                Comprehensive Women's Healthcare from Adolescence to Golden Years
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Get In Touch</h4>
              <div className="space-y-2 text-pink-200">
                <p className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  +91-9876 5432 10
                </p>
                <p className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  care@blossomwomens.com
                </p>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Connect With Us</h4>
              <div className="flex space-x-4">
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="bg-pink-700 hover:bg-pink-600 p-3 rounded-full transition">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="bg-pink-700 hover:bg-pink-600 p-3 rounded-full transition">
                  <Youtube className="h-5 w-5" />
                </a>
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="bg-pink-700 hover:bg-pink-600 p-3 rounded-full transition">
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-pink-700 pt-8 text-center text-pink-200">
            <p>© 2024 Blossom Women's Care. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}