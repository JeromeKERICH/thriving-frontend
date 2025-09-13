import { useState, useEffect } from 'react';

const CTASection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative py-5 md:py-10 bg-gray-900 overflow-hidden">
      
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {/* Section Header */}
          <h2 className="text-2xl md:text-5xl font-serif font-bold text-white mb-6">
            Ready to Thrive as a Mom & Professional?
          </h2>
          
          {/* Subheadline */}
          <p className="text-xl text-white opacity-95 mb-8 max-w-3xl mx-auto">
            Join a community of empowered moms who are balancing family and building flexible careers.
          </p>
        </div>

        <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          

          {/* CTA Button */}
          <button className="group relative px-8 py-4 bg-gradient-to-r from-[#FFA500] to-[#FFD700] text-white font-semibold rounded-full shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden">
            <span className="relative z-10 flex items-center justify-center">
               
              Join Our Community
              <svg className="w-5 h-5 ml-3 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-[#FFA500] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>

          
        </div>
      </div>

      {/* Custom Animation Keyframes */}
      <style jsx>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          33% { transform: translateY(-15px) translateX(10px) scale(1.05); }
          66% { transform: translateY(10px) translateX(-5px) scale(0.95); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          33% { transform: translateY(12px) translateX(-8px) scale(1.1); }
          66% { transform: translateY(-8px) translateX(6px) scale(0.9); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          33% { transform: translateY(-10px) translateX(-6px) scale(1.05); }
          66% { transform: translateY(15px) translateX(4px) scale(0.95); }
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
      `}</style>
    </section>
  );
};

export default CTASection;