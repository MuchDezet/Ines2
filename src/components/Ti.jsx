import React, { useState } from 'react';

const Ti = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    region: '',
    message: '',
    budget: ''
  });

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
    if (!formData.name || !formData.phone || !formData.email || !formData.region) {
      alert('Please fill in all required fields (Name, Phone, Email, Region)');
      return;
    }

    // Format pesan WhatsApp
    let message = `*🎨 NEW PROJECT INQUIRY*\n`;
    message += `━━━━━━━━━━━━━━━━━━\n\n`;
    message += `👤 *Name:* ${formData.name}\n`;
    message += `📱 *Phone:* ${formData.phone}\n`;
    message += `📧 *Email:* ${formData.email}\n`;
    message += `🌍 *Region:* ${formData.region}\n`;
    
    if (formData.budget) {
      message += `💰 *Budget:* $${formData.budget}\n`;
    }
    
    if (formData.message) {
      message += `\n📝 *Message:*\n${formData.message}\n`;
    }
    
    message += `\n━━━━━━━━━━━━━━━━━━\n`;
    message += `_Sent from Portfolio Contact Form_`;

    // Encode pesan untuk URL
    const encodedMessage = encodeURIComponent(message);
    
    // Nomor WhatsApp (format internasional tanpa +)
    const whatsappNumber = '6281315081316';
    
    // Buat URL WhatsApp
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Buka WhatsApp di tab baru
    window.open(whatsappURL, '_blank');
    
    // Reset form setelah submit
    setFormData({
      name: '',
      phone: '',
      email: '',
      region: '',
      message: '',
      budget: ''
    });
  };

  return (
    <div 
      className="min-h-screen bg-white flex flex-col items-center justify-center py-12 px-4 sm:py-20 md:py-24 lg:py-30"
      id="connect-section"
      style={{
        position: 'relative',
        zIndex: 20,
        width: '100vw',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw'
      }}
    >
      {/* Header Text */}
      <div className="text-center mb-6 sm:mb-8 w-full">
        <h1 className="text-xs sm:text-sm md:text-base lg:text-lg font-medium tracking-widest text-gray-600 uppercase">
          LET'S START THE CONVERSATION
        </h1>
      </div>
      
      {/* Main Content */}
      <div className="text-center max-w-5xl mb-12 sm:mb-16 md:mb-20 px-4 w-full">
        {/* GREAT DESIGN */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <h2 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[170px] font-black text-black leading-[0.8] tracking-tighter uppercase"
            style={{ fontFamily: 'Impact' }}
          >
            GREAT DESIGN
          </h2>
        </div>
        
        {/* STARTS WITH */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <p className="text-xs sm:text-sm md:text-base lg:text-lg font-light tracking-wider text-gray-600 uppercase">
            STARTS WITH
          </p>
        </div>
        
        {/* GREAT COLLABORATION */}
        <div className="mb-8 sm:mb-12">
          <h3 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[50px] font-black text-black leading-[0.8] tracking-tighter uppercase"
            style={{ fontFamily: 'Impact' }}
          >
            GREAT COLLABORATION
          </h3>
        </div>
      </div>

      {/* Contact Form */}
      <div className="w-full max-w-2xl px-4 sm:px-6 md:px-8">
        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          {/* Name Field */}
          <div className="relative">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="YOUR NAME*"
              required
              className="w-full bg-transparent border-0 border-b-2 border-gray-300 py-3 px-0 text-black placeholder-gray-500 focus:outline-none focus:border-black text-sm tracking-wide uppercase transition-colors"
            />
          </div>

          {/* Phone Field */}
          <div className="relative">
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="PHONE*"
              required
              className="w-full bg-transparent border-0 border-b-2 border-gray-300 py-3 px-0 text-black placeholder-gray-500 focus:outline-none focus:border-black text-sm tracking-wide uppercase transition-colors"
            />
          </div>

          {/* Email Field */}
          <div className="relative">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="YOUR EMAIL*"
              required
              className="w-full bg-transparent border-0 border-b-2 border-gray-300 py-3 px-0 text-black placeholder-gray-500 focus:outline-none focus:border-black text-sm tracking-wide uppercase transition-colors"
            />
          </div>

          {/* Region Field */}
          <div className="relative">
            <input
              type="text"
              name="region"
              value={formData.region}
              onChange={handleInputChange}
              placeholder="YOUR REGION*"
              required
              className="w-full bg-transparent border-0 border-b-2 border-gray-300 py-3 px-0 text-black placeholder-gray-500 focus:outline-none focus:border-black text-sm tracking-wide uppercase transition-colors"
            />
          </div>

          {/* Message Field */}
          <div className="relative">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="HOW CAN I HELP YOU"
              rows="4"
              className="w-full bg-transparent border-0 border-b-2 border-gray-300 py-3 px-0 text-black placeholder-gray-500 focus:outline-none focus:border-black text-sm tracking-wide uppercase resize-none transition-colors"
            />
          </div>

          {/* Budget Section */}
          <div className="space-y-4 sm:space-y-6 pt-4">
            <label className="block text-xs sm:text-sm text-gray-600 tracking-widest uppercase font-medium">
              PROJECT BUDGET (USD)
            </label>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="budget"
                  value="1K-5K"
                  checked={formData.budget === '1K-5K'}
                  onChange={handleInputChange}
                  className="sr-only"
                />
                <span className={`px-5 sm:px-7 py-2.5 text-xs sm:text-sm font-bold tracking-wider uppercase transition-all rounded ${
                  formData.budget === '1K-5K' 
                    ? 'text-black bg-gray-200 shadow-sm' 
                    : 'text-gray-600 bg-gray-50 hover:text-black hover:bg-gray-100'
                }`}>
                  1K-5K
                </span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="budget"
                  value="5K-10K"
                  checked={formData.budget === '5K-10K'}
                  onChange={handleInputChange}
                  className="sr-only"
                />
                <span className={`px-5 sm:px-7 py-2.5 text-xs sm:text-sm font-bold tracking-wider uppercase transition-all rounded ${
                  formData.budget === '5K-10K' 
                    ? 'text-black bg-gray-200 shadow-sm' 
                    : 'text-gray-600 bg-gray-50 hover:text-black hover:bg-gray-100'
                }`}>
                  5K-10K
                </span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="budget"
                  value="MORE"
                  checked={formData.budget === 'MORE'}
                  onChange={handleInputChange}
                  className="sr-only"
                />
                <span className={`px-5 sm:px-7 py-2.5 text-xs sm:text-sm font-bold tracking-wider uppercase transition-all rounded ${
                  formData.budget === 'MORE' 
                    ? 'text-black bg-gray-200 shadow-sm' 
                    : 'text-gray-600 bg-gray-50 hover:text-black hover:bg-gray-100'
                }`}>
                  MORE
                </span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-8 sm:pt-10 text-center">
            <button
              type="submit"
              className="inline-flex items-center justify-center text-black text-sm sm:text-base font-semibold tracking-wider uppercase border-b-2 border-black pb-1 hover:opacity-60 transition-opacity cursor-pointer"
            >
              DISCUSS THE PROJECT
              <svg className="ml-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Ti;