import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';


const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Premium Background with Layered Effects */}
      <div className="absolute inset-0 z-0">
        {/* Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a4a4d] via-[#5F9EA0] to-[#a8d5d8] opacity-95"></div>
        
        {/* Animated Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-30 animate-shimmer"></div>
        
        {/* Subtle Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMC4yIiBzdHJva2Utb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTAgMEw2MCA2ME02MCAwTDAgNjAiLz48L2c+PC9zdmc+')] opacity-15"></div>
      </div>
      
      {/* Background Image with Refined Overlay */}
      <div className="absolute inset-0 z-5">
        <img 
          src='assets/1.jpg' 
          alt="Elegant motherhood background" 
          className="w-full h-full object-cover opacity-30"
          style={{ objectPosition: 'center 30%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a4a4d]/80 via-transparent to-[#0a4a4d]/80"></div>
      </div>
      
      {/* Geometric Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD700] opacity-10 blur-xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 translate-x-1/3 translate-y-1/3 rounded-full bg-[#5F9EA0] opacity-10 blur-xl"></div>
      
      {/* Floating Elements with Refined Animation */}
      <div className="absolute top-1/4 left-1/5 w-4 h-4 bg-white rounded-full opacity-40 animate-float-1"></div>
      <div className="absolute top-2/3 right-1/4 w-3 h-3 bg-[#FFD700] rounded-full opacity-50 animate-float-2"></div>
      <div className="absolute bottom-1/4 left-2/3 w-2 h-2 bg-white rounded-full opacity-30 animate-float-3"></div>
      
      {/* Content Container with Refined Styling */}
      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Premium Heading with Subtle Animation */}
        <div className={`mb-10 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="text-xs uppercase tracking-[0.2em] text-[#FFD700] mb-4 font-light opacity-80">
            Exclusive Community For Mothers
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl md:text-center text-start font-serif font-bold text-white mb-6 leading-tight">
            Empower Your <span className="text-[#FFD700]">Motherhood</span><br />
            Without Sacrificing Your Career
          </h1>
        </div>
        
        {/* Elegant Subheading */}
        <p className={`text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed font-light transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          Discover your talents, gain in-demand digital skills, and build a flexible career while thriving as a mom.
        </p>
        
        {/* Sleek CTA Buttons */}
        <div className={`flex flex-col sm:flex-row gap-5 justify-center items-center mb-6 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <a href='https://chat.whatsapp.com/EAkIHDgyA6c6Oi0H2BJGwd' className="px-8 py-4 bg-gradient-to-r from-[#FFA500] to-[#FFD700] text-white font-medium rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
            <span className="relative z-10 flex items-center justify-center">
              Join Our Community
              <svg className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-[#FFA500] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
          <Link to='/assessment'className="px-8 py-4 bg-transparent text-white font-medium rounded-full border-2 border-white border-opacity-30 hover:border-opacity-60 transition-all duration-300 group">
            <span className="relative z-10 flex items-center justify-center">
              Take Free Assessment
              <svg className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </span>
          </Link>
         


        </div>
        
        
      
      </div>
      
      {/* Custom Animation Keyframes */}
      <style jsx>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          33% { transform: translateY(-30px) translateX(10px) scale(1.05); }
          66% { transform: translateY(15px) translateX(-5px) scale(0.95); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          33% { transform: translateY(20px) translateX(-15px) scale(1.1); }
          66% { transform: translateY(-10px) translateX(10px) scale(0.9); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          33% { transform: translateY(-15px) translateX(-8px) scale(1.05); }
          66% { transform: translateY(25px) translateX(5px) scale(0.95); }
        }
        @keyframes scroll {
          0% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(12px); }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        .animate-float-1 {
          animation: float1 15s ease-in-out infinite;
        }
        .animate-float-2 {
          animation: float2 12s ease-in-out infinite;
        }
        .animate-float-3 {
          animation: float3 18s ease-in-out infinite;
        }
        .animate-scroll {
          animation: scroll 2s infinite;
        }
        .animate-shimmer {
          animation: shimmer 8s linear infinite;
          background-size: 1000px 100%;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;