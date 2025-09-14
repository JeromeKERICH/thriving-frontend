import { useState, useEffect } from 'react';
import AssessmentFormModal from '../modal/AssessmentForm';

const ProgramsHero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gray-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMC4xIiBzdHJva2Utb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTAgMEw2MCA2ME02MCAwTDAgNjAiLz48L2c+PC9zdmc+')] opacity-10"></div>
      
      
      {/* Content Container */}
      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        
        
        {/* Headline */}
        <h1 className={`text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight transform transition-all duration-1000 delay-150 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
          Our Programs
        </h1>
        
    
        
       
        
        
        <div className={`flex sm:flex-row gap-4 justify-center items-center`}>
        <button className="px-6 py-3 text-xs bg-gradient-to-r from-[#FFA500] to-[#FFD700] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"> <span className="relative z-10">Explore Programs</span> <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-[#FFA500] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-3 text-xs bg-transparent text-white font-semibold rounded-full border-2 border-white border-opacity-30 hover:border-opacity-60 transition-all duration-300 group"> 
            <span className="relative z-10">Take Assessment</span>
          </button>
        </div>
        <AssessmentFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      </div>
      
     
      
      {/* Custom Animation Keyframes */}
      <style jsx>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          33% { transform: translateY(-20px) translateX(10px) scale(1.05); }
          66% { transform: translateY(10px) translateX(-5px) scale(0.95); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          33% { transform: translateY(15px) translateX(-12px) scale(1.1); }
          66% { transform: translateY(-8px) translateX(8px) scale(0.9); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          33% { transform: translateY(-12px) translateX(-8px) scale(1.05); }
          66% { transform: translateY(18px) translateX(5px) scale(0.95); }
        }
        @keyframes scroll {
          0% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(12px); }
        }
        @keyframes bounceSlow {
          0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
          40% {transform: translateY(-8px);}
          60% {transform: translateY(-4px);}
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
        .animate-bounce-slow {
          animation: bounceSlow 2s infinite;
        }
      `}</style>
    </section>
  );
};

export default ProgramsHero;