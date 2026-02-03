import React, { useState } from 'react';

const Certificate = () => {
  const [hoveredItem, setHoveredItem] = useState(null);

  const certificates = [
    {
      id: 1,
  number: '00-1',
  title: 'BEST PRESENTATION & BEST INNOVATION',
  institution: 'JunctionX',
  year: '2024',
  skills: [
    '/BLOCKCHAIN',
    '/INNOVATION',
    '/PITCHING',
    '/PRODUCT STRATEGY',
    '/TEAM COLLABORATION'
  ],
  description: 'AWARDED BEST PRESENTATION AND BEST INNOVATION FOR DEVELOPING A BLOCKCHAIN-BASED APPLICATION FOR PET OWNERSHIP. THE PROJECT FOCUSED ON DECENTRALIZED OWNERSHIP VERIFICATION, TRANSPARENCY, AND REAL-WORLD IMPACT, PRESENTED AT JUNCTIONX HO CHI MINH 2024.',
  credential: 'JUNCTIONX-HCM-2024',
  image: './img/2.jpeg'
    },
    {
    id: 2,
      number: '00-2',
      title: 'UI/UX DESIGN BOOTCAMP',
      institution: 'PixelNova Academy',
      year: '2023',
      skills: [
        '/UI DESIGN',
        '/UX RESEARCH',
        '/WIREFRAMING',
        '/PROTOTYPING',
        '/DESIGN SYSTEM'
      ],
      description: 'COMPLETED A 1-WEEK INTENSIVE UI/UX DESIGN BOOTCAMP FOCUSED ON USER-CENTERED DESIGN PRINCIPLES, UX RESEARCH, WIREFRAMING, AND INTERACTIVE PROTOTYPING. DEVELOPED PRACTICAL SKILLS IN DESIGN THINKING, USABILITY, AND VISUAL HIERARCHY THROUGH HANDS-ON PROJECTS AND MENTOR GUIDANCE.',
      credential: 'PIXELNOVA-UIUX-2023',
      image: './img/ui.png'
    },
    {
      id: 3,
        number: '00-3',
        title: 'AI IMPLEMENTATION & DEVELOPMENT',
        institution: 'Dicoding',
        year: '2024',
        skills: [
          '/ARTIFICIAL INTELLIGENCE',
          '/AI STRATEGY',
          '/MODEL IMPLEMENTATION',
          '/NATIONAL SECURITY',
          '/DATA ANALYSIS'
        ],
        description: 'COMPLETED AN INTENSIVE BOOTCAMP FOCUSED ON THE IMPLEMENTATION AND DEVELOPMENT OF ARTIFICIAL INTELLIGENCE FOR NATIONAL PROTECTION. COVERED AI FUNDAMENTALS, REAL-WORLD USE CASES, AND RESPONSIBLE DEPLOYMENT STRATEGIES.',
        credential: 'DICODING-AI-2024',
        image: './img/ai.png'
    },
    {
      id: 4,
      number: '00-4',
      title: 'Hackathon Decentralized Application',
      institution: 'COINBASE',
      year: '2024',
      skills: ['/PYTHON', '/ERC-20', '/SOLIDITY'],
      description: 'COMPREHENSIVE FULL STACK DEVELOPMENT COVERING BOTH FRONTEND AND BACKEND TECHNOLOGIES. FROM DATABASE DESIGN TO API DEVELOPMENT AND CLOUD DEPLOYMENT - EVERYTHING IS DESIGNED TO BUILD COMPLETE, SCALABLE WEB APPLICATIONS.',
      credential: 'COUR-FS-2024',
      image: './img/coin.jpeg'
    },
    {
      id: 5,
        number: '00-5',
        title: 'OPTIMIZED AI FOR CODE & BUSINESS',
        institution: 'Hacktiv8 Indonesia',
        year: '2024',
        skills: [
          '/AI OPTIMIZATION',
          '/PROMPT ENGINEERING',
          '/BUSINESS AUTOMATION',
          '/SOFTWARE DEVELOPMENT',
          '/AI TOOLS'
        ],
        description: 'SUCCESSFULLY COMPLETED A PROFESSIONAL PROGRAM FOCUSED ON OPTIMIZING AI FOR SOFTWARE DEVELOPMENT AND BUSINESS APPLICATIONS. LEARNED PRACTICAL AI USAGE FOR CODING EFFICIENCY, DECISION MAKING, AND PRODUCTIVITY.',
        credential: 'HACKTIV8-AI-2024',
        image: './img/hac.png'
    }
  ];

  return (
    <div className="min-h-screen py-20 px-8 font-mono bg-white relative">
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="flex justify-between items-start mb-16 pt-16 relative z-50">
          <div className="relative z-50">
            <h1 className="text-[80px] md:text-[120px] lg:text-[180px] font-black text-black uppercase tracking-tighter leading-[0.8] mb-4 relative z-50"
            style={{ fontFamily: 'Impact' }}>
              CERTIFICATES
            </h1>
            <p className="text-gray-600 text-lg font-light max-w-md relative z-50">
              PROFESSIONAL CERTIFICATIONS & ACHIEVEMENTS
            </p>
          </div>
          <div className="text-right mt-12 relative z-50">
            <span className="text-neutral-400 text-xl font-light tracking-wider">CERT/5</span>
          </div>
        </div>

        {/* Certificate Grid - Garis atas dipertebal */}
        <div className="border-t-4 border-black relative z-10">
          <div className="flex flex-col md:flex-row h-auto md:h-[600px]">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className={`relative bg-white border-b-3 md:border-b-0 md:border-r-3 border-black last:border-b-0 last:border-r-0 cursor-pointer transition-all duration-500 ease-out overflow-hidden ${
                  hoveredItem === cert.id 
                    ? 'md:flex-[2.5] flex-grow shadow-lg' 
                    : hoveredItem !== null 
                      ? 'md:flex-[0.8] flex-grow' 
                      : 'flex-1'
                }`}
                onMouseEnter={() => setHoveredItem(cert.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                {/* Default State - Tanpa Gambar */}
                <div className={`p-8 h-full transition-all duration-300 ${
                  hoveredItem === cert.id ? 'opacity-0' : 'opacity-100'
                }`}>
                  <div className="mb-8">
                    <span className="text-neutral-400 text-sm font-light tracking-wider">
                      {cert.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-black uppercase leading-tight tracking-tight">
                    {cert.title}
                  </h3>
                  {/* Garis pemisah dipertebal */}
                  <div className="mt-6">
                    <div className="w-8 h-1 bg-neutral-400 mb-2"></div>
                    <p className="text-sm text-neutral-500">{cert.institution} | {cert.year}</p>
                  </div>
                </div>

                {/* Hover State - Dengan Gambar */}
                <div className={`absolute inset-0 bg-white transition-all duration-500 ${
                  hoveredItem === cert.id 
                    ? 'opacity-100' 
                    : 'opacity-0'
                }`}>
                  <div className="h-full flex flex-col">
                    {/* Top Section - Header & Title - Garis bawah dipertebal */}
                    <div className="px-8 pt-8 pb-6 border-b-2 border-neutral-300">
                      <div className="flex items-start justify-between mb-4">
                        <span className="text-neutral-400 text-sm font-light tracking-wider">
                          {cert.number}
                        </span>
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">✓</span>
                        </div>
                      </div>
                      <h3 className="text-2xl font-black text-black uppercase tracking-tight leading-tight mb-2">
                        // {cert.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-neutral-600 font-medium">{cert.institution}</span>
                        <span className="w-2 h-2 bg-neutral-500 rounded-full"></span>
                        <span className="text-neutral-500">{cert.year}</span>
                      </div>
                    </div>

                    {/* Middle Section - Skills & Visual */}
                    <div className="flex-1 flex flex-col md:flex-row">
                      {/* Left - Skills */}
                      <div className="flex-1 p-8">
                        <h4 className="text-sm font-bold text-black mb-4 tracking-wider">SKILLS COVERED</h4>
                        <div className="space-y-3">
                          {cert.skills.map((skill, skillIndex) => (
                            <div key={skillIndex} className="flex items-center gap-3">
                              {/* Bullet point dipertebal/diperbesar */}
                              <div className="w-3 h-3 bg-black rounded-full flex-shrink-0"></div>
                              <span className="text-sm text-black font-medium">{skill}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right - Certificate Image */}
                      <div className="flex-1 p-8 flex items-center justify-center">
                        <div className="relative">
                          {/* Main Certificate Image - Border dipertebal */}
                          <div className={`w-56 h-40 bg-white border-4 border-neutral-400 rounded-xl shadow-xl overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                            hoveredItem === cert.id 
                              ? 'transform translate-y-0 opacity-100 scale-100' 
                              : 'transform translate-y-6 opacity-0 scale-95'
                          }`}>
                            <img 
                              src={cert.image} 
                              alt={cert.title}
                              className="w-full h-full object-cover transition-all duration-800 ease-out"
                            />
                          </div>
                          
                          {/* Shadow Effect */}
                          <div className={`absolute top-2 left-2 w-56 h-40 bg-neutral-800 rounded-xl shadow-lg -z-10 transition-all duration-1000 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                            hoveredItem === cert.id 
                              ? 'transform translate-x-0 translate-y-0 opacity-60' 
                              : 'transform translate-x-1 translate-y-1 opacity-30'
                          }`}></div>
                          
                          {/* Credential Badge */}
                          <div className={`absolute -bottom-2 -right-2 bg-black text-white px-3 py-1 rounded-lg text-xs font-mono transition-all duration-800 ease-out ${
                            hoveredItem === cert.id 
                              ? 'transform translate-y-0 opacity-100 delay-300' 
                              : 'transform translate-y-3 opacity-0 delay-0'
                          }`}>
                            {cert.credential}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Section - Description - Garis atas dipertebal */}
                    <div className="px-8 py-6 bg-neutral-50 border-t-2 border-neutral-300">
                      <p className="text-sm text-neutral-700 leading-relaxed">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificate;