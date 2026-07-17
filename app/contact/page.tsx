"use client";

import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  Users,
  Headphones,
  Zap,
  Mail,
  Phone,
  MapPin,
  Shield,
  Star,
  Clock,
  Building2,
  Globe,
  MessageCircle,
  CheckCircle,
} from 'lucide-react';
import Footer from '../components/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    property: '',
    propertyType: '',
    rooms: '',
    message: '',
  });

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className="min-h-screen bg-[#FDF8F3]">
      
      {/* Hero Section - Maroon Theme */}
      <section className="relative overflow-hidden bg-[#FDF8F3] pt-16 pb-8 lg:pt-24 lg:pb-12">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FDF8F3] via-white to-[#F5EFE9]" />
        <div className="absolute left-20 top-20 w-80 h-80 rounded-full bg-[#741917]/10 blur-[120px]" />
        <div className="absolute right-20 bottom-10 w-80 h-80 rounded-full bg-[#741917]/5 blur-[120px]" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div
            style={{
              opacity: 1,
              transform: 'translateY(0)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
            }}
          >
            <div className="inline-block mb-4 sm:mb-6 md:mb-8 relative">
              <span className="inline-block text-[10px] sm:text-[8px] md:text-[10px] font-bold tracking-[0.2em] uppercase text-white px-4 sm:px-4 md:px-6 py-1.5 sm:py-1.5 md:py-2 bg-[#741917] rounded-lg shadow-lg shadow-amber-500/25 relative">
                Contact Us
                <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-tr-lg rounded-bl-lg" />
                <span className="absolute -bottom-1 -left-1 w-3 h-3 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-white/20 backdrop-blur-sm rounded-bl-lg rounded-tr-lg" />
              </span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black leading-[1.1] tracking-tight text-slate-900">
              Let's Start a
              <br />
              <span className="text-[#741917]">
                Conversation
              </span>
            </h1>
            
            <p className="mt-2 sm:mt-4 md:mt-6 text-sm sm:text-md md:text-xl text-slate-700 leading-relaxed max-w-5xl mx-auto">
              Ready to transform your hospitality business? Reach out to our team and
              discover how Blackstone AI can help you grow.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <div ref={sectionRef}>
        <section className="bg-[#FDF8F3] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div 
              className="relative rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] border border-[#F2E8DE] bg-[#FFFDFB] p-4 sm:p-6 md:p-8 lg:p-14 overflow-hidden"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease',
              }}
            >
              {/* Background Effects - Maroon */}
              <div className="absolute -left-20 sm:-left-32 top-10 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] rounded-full bg-[#741917]/10 blur-[80px] sm:blur-[120px] opacity-60" />
              <div className="absolute -right-20 sm:-right-32 bottom-0 w-[220px] sm:w-[320px] h-[220px] sm:h-[320px] rounded-full bg-[#741917]/5 blur-[80px] sm:blur-[120px] opacity-60" />

              <div className="relative z-10">
                {/* New Layout: Form Left, Map & Address Right */}
                <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">

                  {/* LEFT SIDE - Dark Shaded Form with Maroon Gradient */}
                  <div
                    className="
                      relative
                      overflow-hidden
                      rounded-[24px] sm:rounded-[28px] lg:rounded-[32px]
                      p-5 sm:p-6 lg:p-8
                      bg-gradient-to-br
                      from-slate-950
                      via-slate-900
                      to-slate-800
                      border border-slate-700/50
                      shadow-[0_30px_80px_rgba(15,23,42,0.30)] sm:shadow-[0_40px_120px_rgba(15,23,42,0.35)]
                      flex flex-col
                    "
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                      transition: 'opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s',
                    }}
                  >
                    {/* Glow Effects - Maroon Gradient */}
                    <div className="absolute -top-32 -right-24 w-48 sm:w-72 h-48 sm:h-72 bg-[#741917]/30 rounded-full blur-[80px] sm:blur-[120px]" />
                    <div className="absolute -bottom-32 -left-24 w-48 sm:w-72 h-48 sm:h-72 bg-[#741917]/20 rounded-full blur-[80px] sm:blur-[120px]" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#741917]/10 via-transparent to-transparent" />

                    <div className="relative z-10 flex flex-col h-full">
                      {/* Trust Badge */}
                      <div className="mb-3 sm:mb-5 flex items-center gap-2 sm:gap-3">
                        <div className="h-1.5 sm:h-2 w-1.5 sm:w-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-xs sm:text-sm font-medium text-slate-300">
                          Trusted by 500+ Hotels & Resorts
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight">
                        Request a Demo
                      </h3>

                      <p className="mt-2 sm:mt-3 text-slate-300 text-xs sm:text-sm leading-relaxed">
                        Discover how Blackstone AI helps hotels increase bookings,
                        automate operations, and deliver exceptional guest experiences.
                      </p>

                      <form onSubmit={handleSubmit} className="mt-5 sm:mt-6 flex-1 flex flex-col">

                        <div className="space-y-3 sm:space-y-4 flex-1">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                              name="firstName"
                              value={formData.firstName}
                              onChange={handleChange}
                              placeholder="First Name"
                              className="h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-400 outline-none focus:border-[#741917] focus:bg-white/10 text-xs sm:text-sm transition-all duration-300"
                            />
                            <input
                              name="lastName"
                              value={formData.lastName}
                              onChange={handleChange}
                              placeholder="Last Name"
                              className="h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-400 outline-none focus:border-[#741917] focus:bg-white/10 text-xs sm:text-sm transition-all duration-300"
                            />
                          </div>

                          <input
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Business Email"
                            className="w-full h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-400 outline-none focus:border-[#741917] focus:bg-white/10 text-xs sm:text-sm transition-all duration-300"
                          />

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              placeholder="Phone Number"
                              className="h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-400 outline-none focus:border-[#741917] focus:bg-white/10 text-xs sm:text-sm transition-all duration-300"
                            />
                            <input
                              name="property"
                              value={formData.property}
                              onChange={handleChange}
                              placeholder="Property Name"
                              className="h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-400 outline-none focus:border-[#741917] focus:bg-white/10 text-xs sm:text-sm transition-all duration-300"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <select
                              name="propertyType"
                              value={formData.propertyType}
                              onChange={handleChange}
                              className="h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-slate-300 outline-none focus:border-[#741917] focus:bg-white/10 text-xs sm:text-sm transition-all duration-300"
                            >
                              <option className="bg-slate-900 text-white" value="">Property Type</option>
                              <option className="bg-slate-900 text-white" value="hotel">Hotel</option>
                              <option className="bg-slate-900 text-white" value="resort">Resort</option>
                              <option className="bg-slate-900 text-white" value="villa">Villa</option>
                              <option className="bg-slate-900 text-white" value="homestay">Homestay</option>
                            </select>

                            <select
                              name="rooms"
                              value={formData.rooms}
                              onChange={handleChange}
                              className="h-10 sm:h-11 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-slate-300 outline-none focus:border-[#741917] focus:bg-white/10 text-xs sm:text-sm transition-all duration-300"
                            >
                              <option className="bg-slate-900 text-white" value="">Number of Rooms</option>
                              <option className="bg-slate-900 text-white" value="1-20">1-20</option>
                              <option className="bg-slate-900 text-white" value="21-50">21-50</option>
                              <option className="bg-slate-900 text-white" value="51-100">51-100</option>
                              <option className="bg-slate-900 text-white" value="100+">100+</option>
                            </select>
                          </div>

                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={3}
                            placeholder="Tell us your biggest operational challenge..."
                            className="
                              w-full
                              p-3 sm:p-4
                              rounded-lg sm:rounded-xl
                              bg-white/5
                              border border-white/10
                              text-white
                              placeholder:text-slate-400
                              resize-none
                              outline-none
                              focus:border-[#741917]
                              focus:bg-white/10
                              text-xs sm:text-sm
                              transition-all
                              duration-300
                            "
                          />
                        </div>

                        {/* Benefits */}
                        <div className="grid grid-cols-2 gap-2 mt-3">
                          {[
                            "✓ Free Consultation",
                            "✓ Custom Walkthrough",
                            "✓ No Commitment",
                            "✓ Fast Implementation",
                          ].map((benefit) => (
                            <div key={benefit} className="text-[10px] sm:text-xs text-slate-300">
                              {benefit}
                            </div>
                          ))}
                        </div>

                        {/* CTA - Maroon Gradient */}
                        <button
                          type="submit"
                          className="
                            w-full
                            h-10 sm:h-11
                            rounded-full
                            bg-gradient-to-r
                            from-[#741917]
                            to-[#5f1412]
                            text-white
                            font-semibold
                            text-xs sm:text-sm
                            shadow-lg
                            transition-all
                            duration-300
                            hover:scale-[1.02]
                            hover:shadow-[#741917]/25
                            relative
                            overflow-hidden
                            group
                            mt-3
                          "
                        >
                          <span className="relative z-10">Schedule My Demo</span>
                          <span className="absolute inset-0 bg-gradient-to-r from-[#5f1412] to-[#4a0f0e] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </button>

                        <p className="text-center text-[8px] sm:text-[10px] text-slate-400 mt-2">
                          By submitting this form, you agree to receive communications
                          about Blackstone AI products and services.
                        </p>

                      </form>
                    </div>
                  </div>

                  {/* RIGHT SIDE - Map & Address Info */}
                  <div className="flex flex-col space-y-4 sm:space-y-5">
                    {/* Map Section */}
                    <div
                      className="relative rounded-[24px] sm:rounded-[28px] lg:rounded-[32px] overflow-hidden h-[250px] sm:h-[280px] lg:h-[300px] border border-[#F2E8DE] shadow-sm flex-shrink-0"
                      style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                        transition: `opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s`,
                      }}
                    >
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345094247!2d-122.41941548468141!3d37.77492977975955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808c3e2f9a8b%3A0x8b7a2e2c8c7b8a2e!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus&markers=color:red%7C37.774929,-122.419415"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0 w-full h-full"
                        title="Blackstone AI Location"
                      />
                      
                      {/* Gradient Overlay - Maroon */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#741917]/20 via-transparent to-transparent pointer-events-none" />
                    </div>

                    {/* Address & Contact Info Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 flex-shrink-0">
                      {/* Address Card */}
                      <div
                        className="bg-white rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 border border-[#F2E8DE] shadow-sm hover:shadow-md transition-all duration-300 hover:border-[#741917]/30"
                        style={{
                          opacity: isVisible ? 1 : 0,
                          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                          transition: `opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s`,
                        }}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#741917]/10 flex items-center justify-center flex-shrink-0">
                            <MapPin size={18} className="text-[#741917]" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-[#2D241D] text-sm sm:text-base">Visit Us</h4>
                            <p className="text-[#8C8178] text-xs sm:text-sm mt-1 leading-relaxed">
                              123 Market Street<br />
                              Suite 400<br />
                              San Francisco, CA 94105
                            </p>
                            <a 
                              href="https://maps.google.com/maps?daddr=San+Francisco+CA" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-[#741917] hover:text-[#5f1412] font-medium mt-2 transition-colors"
                            >
                              Get Directions
                              <ArrowRight size={12} />
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Contact Info Card */}
                      <div
                        className="bg-white rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 border border-[#F2E8DE] shadow-sm hover:shadow-md transition-all duration-300 hover:border-[#741917]/30"
                        style={{
                          opacity: isVisible ? 1 : 0,
                          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                          transition: `opacity 0.6s ease 0.35s, transform 0.6s ease 0.35s`,
                        }}
                      >
                        <div className="space-y-3">
                          {/* Email */}
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#741917]/10 flex items-center justify-center flex-shrink-0">
                              <Mail size={15} className="text-[#741917]" />
                            </div>
                            <div>
                              <p className="text-[10px] text-[#8C8178]">Email</p>
                              <a href="mailto:hello@blackstoneai.com" className="text-xs sm:text-sm text-[#2D241D] hover:text-[#741917] transition-colors font-medium">
                                hello@blackstoneai.com
                              </a>
                            </div>
                          </div>

                          {/* Phone */}
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#741917]/10 flex items-center justify-center flex-shrink-0">
                              <Phone size={15} className="text-[#741917]" />
                            </div>
                            <div>
                              <p className="text-[10px] text-[#8C8178]">Phone</p>
                              <a href="tel:+15551234567" className="text-xs sm:text-sm text-[#2D241D] hover:text-[#741917] transition-colors font-medium">
                                +1 (555) 123-4567
                              </a>
                            </div>
                          </div>

                          {/* Hours */}
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#741917]/10 flex items-center justify-center flex-shrink-0">
                              <Clock size={15} className="text-[#741917]" />
                            </div>
                            <div>
                              <p className="text-[10px] text-[#8C8178]">Hours</p>
                              <p className="text-xs sm:text-sm text-[#2D241D] font-medium">
                                Mon-Fri: 9:00 AM - 6:00 PM
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Contact Feature Cards - BIGGER */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 flex-1">
                      {[
                        { icon: Headphones, label: "24/7 Support", desc: "Always here to help", bg: "from-[#741917]/10 to-[#741917]/5" },
                        { icon: Zap, label: "Fast Response", desc: "Under 2 hours", bg: "from-[#741917]/10 to-[#741917]/5" },
                        { icon: Users, label: "Expert Team", desc: "Hospitality pros", bg: "from-[#741917]/10 to-[#741917]/5" },
                      ].map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className="bg-white rounded-[16px] sm:rounded-[20px] p-4 sm:p-5 lg:p-6 border border-[#F2E8DE] text-center hover:border-[#741917]/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col items-center justify-center"
                            style={{
                              opacity: isVisible ? 1 : 0,
                              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                              transition: `opacity 0.5s ease ${0.4 + index * 0.1}s, transform 0.5s ease ${0.4 + index * 0.1}s`,
                            }}
                          >
                            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#741917]/15 to-[#741917]/5 flex items-center justify-center mb-3">
                              <Icon size={22} className="text-[#741917]" />
                            </div>
                            <h4 className="font-semibold text-[#2D241D] text-sm sm:text-base">
                              {item.label}
                            </h4>
                            <p className="text-[11px] sm:text-sm text-[#8C8178] mt-1">
                              {item.desc}
                            </p>
                            <div className="mt-2 w-8 h-0.5 rounded-full bg-[#741917]/20" />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}