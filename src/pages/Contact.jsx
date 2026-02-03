import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Globe, Send, CheckCircle, Download } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    service: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Refs for GSAP animations
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const contactInfoRef = useRef(null);
  const formRef = useRef(null);
  const socialRef = useRef(null);

  useEffect(() => {
    // Simple CSS animations since GSAP requires external library
    const animateElements = () => {
      // Header animation
      if (headerRef.current) {
        const headerChildren = headerRef.current.children;
        Array.from(headerChildren).forEach((child, index) => {
          child.style.opacity = '0';
          child.style.transform = 'translateY(30px)';
          setTimeout(() => {
            child.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            child.style.opacity = '1';
            child.style.transform = 'translateY(0)';
          }, index * 150);
        });
      }

      // Contact info animation
      if (contactInfoRef.current) {
        const infoItems = contactInfoRef.current.querySelectorAll('.contact-item');
        infoItems.forEach((item, index) => {
          item.style.opacity = '0';
          item.style.transform = 'translateX(-30px)';
          setTimeout(() => {
            item.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
          }, 400 + (index * 100));
        });
      }

      // Form fields animation
      if (formRef.current) {
        const formFields = formRef.current.querySelectorAll('.form-field');
        formFields.forEach((field, index) => {
          field.style.opacity = '0';
          field.style.transform = 'translateY(20px)';
          setTimeout(() => {
            field.style.transition = 'all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            field.style.opacity = '1';
            field.style.transform = 'translateY(0)';
          }, 600 + (index * 80));
        });
      }

      // Social links animation
      if (socialRef.current) {
        const socialItems = socialRef.current.querySelectorAll('.social-item');
        socialItems.forEach((item, index) => {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 1200 + (index * 100));
        });
      }
    };

    animateElements();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validasi form
    if (!formData.name || !formData.email || !formData.phone || !formData.service || !formData.message) {
      alert('Please fill in all required fields');
      return;
    }
    
    setIsSubmitting(true);
    
    // Format pesan WhatsApp
    let message = `*💼 NEW CONTACT REQUEST*\n`;
    message += `━━━━━━━━━━━━━━━━━━\n\n`;
    message += `👤 *Name:* ${formData.name}\n`;
    message += `📧 *Email:* ${formData.email}\n`;
    message += `📱 *Phone:* ${formData.phone}\n`;
    
    if (formData.company) {
      message += `🏢 *Company:* ${formData.company}\n`;
    }
    
    message += `🔧 *Service:* ${formData.service}\n`;
    message += `\n📝 *Message:*\n${formData.message}\n`;
    message += `\n━━━━━━━━━━━━━━━━━━\n`;
    message += `_Sent from Portfolio Contact Page_`;

    // Encode pesan untuk URL
    const encodedMessage = encodeURIComponent(message);
    
    // Nomor WhatsApp (format internasional tanpa +)
    const whatsappNumber = '6281315081316';
    
    // Buat URL WhatsApp
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Simulasi delay untuk animasi
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Buka WhatsApp di tab baru
      window.open(whatsappURL, '_blank');
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          message: '',
          service: ''
        });
      }, 3000);
    }, 1000);
  };

  const handleDownloadCV = () => {
    // Create a temporary link to download CV
    // In production, replace with actual CV file URL
    const link = document.createElement('a');
    link.href = '/path-to-your-cv/CV_Muchamad_Dzaki.pdf'; // Update with actual CV path
    link.download = 'CV_Muchamad_Dzaki.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const contactInfo = {
    email: "dzakirafa79@gmail.com",
    phone: "+62 813-1508-1316",
    location: "Jakarta, Indonesia",
    website: "dzakiportfolio.com"
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/muchamad-fahrudin-a58a21284' },
    { name: 'GitHub', icon: Github, url: 'https://github.com/MuchDezet' },
    { name: 'Portfolio', icon: Globe, url: 'https://dzakiportfolio.com' }
  ];

  return (
    <div 
      ref={sectionRef}
      className="min-h-screen bg-white py-12 px-4 sm:py-20 md:py-24 lg:py-32"
      style={{
        position: 'relative',
        width: '100vw',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw'
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div ref={headerRef} className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-xs sm:text-sm md:text-base lg:text-lg font-medium tracking-widest text-gray-600 uppercase mb-4 sm:mb-6">
            GET IN TOUCH
          </h2>
          
          <h1 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-black leading-[0.85] tracking-tighter uppercase mb-6 sm:mb-8"
            style={{ fontFamily: 'Impact' }}
          >
            LET'S CREATE
            <br />
            <span className="ml-0 sm:ml-12 md:ml-24">SOMETHING</span>
            <br />
            <span className="ml-0 sm:ml-24 md:ml-48">AMAZING</span>
          </h1>
          
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto tracking-wide">
            Ready to bring your vision to life? Drop me a message and let's discuss how we can work together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Contact Information */}
          <div ref={contactInfoRef} className="space-y-8">
            <div>
              <h3 
                className="text-2xl sm:text-3xl md:text-4xl font-black text-black uppercase tracking-tight mb-6 sm:mb-8"
                style={{ fontFamily: 'Impact' }}
              >
                Contact Information
              </h3>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="contact-item flex items-start space-x-4 group cursor-pointer">
                  <div className="mt-1 p-3 bg-black group-hover:bg-gray-800 transition-colors">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600 uppercase tracking-wider font-medium mb-1">Email</p>
                    <p className="text-sm sm:text-base md:text-lg text-black font-semibold">{contactInfo.email}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="contact-item flex items-start space-x-4 group cursor-pointer">
                  <div className="mt-1 p-3 bg-black group-hover:bg-gray-800 transition-colors">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600 uppercase tracking-wider font-medium mb-1">Phone</p>
                    <p className="text-sm sm:text-base md:text-lg text-black font-semibold">{contactInfo.phone}</p>
                  </div>
                </div>

                {/* Location */}
                <div className="contact-item flex items-start space-x-4 group cursor-pointer">
                  <div className="mt-1 p-3 bg-black group-hover:bg-gray-800 transition-colors">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600 uppercase tracking-wider font-medium mb-1">Location</p>
                    <p className="text-sm sm:text-base md:text-lg text-black font-semibold">{contactInfo.location}</p>
                  </div>
                </div>

                {/* Website */}
                <div className="contact-item flex items-start space-x-4 group cursor-pointer">
                  <div className="mt-1 p-3 bg-black group-hover:bg-gray-800 transition-colors">
                    <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600 uppercase tracking-wider font-medium mb-1">Website</p>
                    <p className="text-sm sm:text-base md:text-lg text-black font-semibold">{contactInfo.website}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div ref={socialRef} className="pt-8 border-t-2 border-gray-200">
              <h4 className="text-xs sm:text-sm text-gray-600 uppercase tracking-widest font-medium mb-6">
                Connect With Me
              </h4>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-item flex items-center space-x-3 px-6 py-3 bg-black text-white hover:bg-gray-800 transition-all group"
                  >
                    <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span className="font-semibold text-sm tracking-wide">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Badge */}
            <div className="contact-item inline-flex items-center space-x-3 px-6 py-4 bg-gray-100 mt-8">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-black uppercase tracking-wide">
                Available for Projects
              </span>
            </div>

            {/* Download CV Button */}
            <div className="mt-6">
              <button
                onClick={handleDownloadCV}
                className="relative group cursor-pointer overflow-hidden py-3 px-8 inline-flex items-center justify-center"
              >
                <Download className="w-5 h-5 mr-3 relative z-10 transition-all duration-500 group-hover:text-white" />
                <span className="inline-block text-gray-800 font-mono font-bold tracking-widest text-sm transition-all duration-500 group-hover:text-white group-hover:scale-105 relative z-10">
                  [ DOWNLOAD CV ]
                </span>
                <div className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 z-0"></div>
                <div className="absolute top-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></div>
                <div className="absolute bottom-0 right-0 w-0 h-0.5 bg-black transition-all duration-300 delay-100 group-hover:w-full"></div>
                <div className="absolute left-0 top-0 h-0 w-0.5 bg-black transition-all duration-300 delay-75 group-hover:h-full"></div>
                <div className="absolute right-0 bottom-0 h-0 w-0.5 bg-black transition-all duration-300 delay-150 group-hover:h-full"></div>
              </button>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div ref={formRef}>
            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              {/* Name Field */}
              <div className="form-field">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="YOUR NAME*"
                  required
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 py-3 sm:py-4 px-0 text-black placeholder-gray-500 focus:outline-none focus:border-black text-sm sm:text-base tracking-wide uppercase transition-colors"
                />
              </div>

              {/* Email Field */}
              <div className="form-field">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="YOUR EMAIL*"
                  required
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 py-3 sm:py-4 px-0 text-black placeholder-gray-500 focus:outline-none focus:border-black text-sm sm:text-base tracking-wide uppercase transition-colors"
                />
              </div>

              {/* Phone Field */}
              <div className="form-field">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="PHONE NUMBER*"
                  required
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 py-3 sm:py-4 px-0 text-black placeholder-gray-500 focus:outline-none focus:border-black text-sm sm:text-base tracking-wide uppercase transition-colors"
                />
              </div>

              {/* Company Field */}
              <div className="form-field">
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="COMPANY / ORGANIZATION"
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 py-3 sm:py-4 px-0 text-black placeholder-gray-500 focus:outline-none focus:border-black text-sm sm:text-base tracking-wide uppercase transition-colors"
                />
              </div>

              {/* Service Selection */}
              <div className="form-field">
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 py-3 sm:py-4 px-0 text-black focus:outline-none focus:border-black text-sm sm:text-base tracking-wide uppercase transition-colors appearance-none cursor-pointer"
                  style={{ 
                    color: formData.service ? 'black' : '#6b7280'
                  }}
                >
                  <option value="">SELECT SERVICE*</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Technical Consulting">Technical Consulting</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Message Field */}
              <div className="form-field">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="YOUR MESSAGE*"
                  rows="5"
                  required
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 py-3 sm:py-4 px-0 text-black placeholder-gray-500 focus:outline-none focus:border-black text-sm sm:text-base tracking-wide uppercase resize-none transition-colors"
                />
              </div>

              {/* Submit Button */}
              <div className="form-field pt-4 sm:pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 sm:px-12 py-4 sm:py-5 bg-black text-white text-sm sm:text-base font-bold tracking-wider uppercase hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      SENDING...
                    </>
                  ) : isSubmitted ? (
                    <>
                      <CheckCircle className="w-5 h-5 mr-3" />
                      MESSAGE SENT!
                    </>
                  ) : (
                    <>
                      SEND MESSAGE
                      <Send className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="mt-16 sm:mt-20 pt-8 sm:pt-12 border-t-2 border-gray-200 text-center">
          <p className="text-xs sm:text-sm text-gray-600 tracking-widest uppercase">
            Response Time: Usually Within 24 Hours
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;