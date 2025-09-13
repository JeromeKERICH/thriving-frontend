import { useState, useEffect } from 'react';

const OurStorySection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative py-5 md:py-10 bg-gradient-to-b from-[#f8fafc] to-[#f0f4f8] overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-[#5F9EA0] opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-[#FFA500] opacity-5 rounded-full translate-x-1/3 translate-y-1/3"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Image Section */}
          <div className={`w-full lg:w-2/5 transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="assets/lucy.jpg" 
                  alt="Lucy Kariuki - Founder of Thriving Moms' Space" 
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-[#5F9EA0] rounded-2xl opacity-30"></div>
              
              {/* Founder Badge */}
              <div className="absolute -bottom-4 left-6 bg-white py-2 px-4 rounded-full shadow-md z-20">
                <p className="text-sm font-medium text-[#5F9EA0]">Lucy Kariuki, Founder</p>
              </div>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="w-full lg:w-3/5">
            <div className={`mb-4 transform transition-all duration-1000 delay-150 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-gray-800 mb-4">
                Our Story: From <span className="text-[#5F9EA0]">Challenge</span> to <span className="text-[#FFA500]">Empowerment</span>
              </h2>
              <p className="text-lg text-gray-600 font-light mb-8">
                Every thriving mom has a story. Here's ours.
              </p>
            </div>
            
            <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Thriving Moms' Space was born from the real struggles of balancing motherhood and career dreams. Our founder, Lucy Kariuki, turned her challenges into an opportunity, and created a safe space for moms everywhere to learn, grow, and thrive.
              </p>
              
              <div className="flex items-start mb-6 bg-white p-4 rounded-2xl">
                
                <p className="text-gray-800 font-medium">
                  We believe that motherhood should never dim your ambitions, it should fuel them.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                <div className="flex items-center">
                  
                  <div>
                    <h4 className="font-semibold text-gray-800">Supportive Community</h4>
                    <p className="text-sm text-gray-600">Connect with like-minded moms, start your career and soon, you will see the results as a thriving mom</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  
                  <div>
                    <h4 className="font-semibold text-gray-800">Skill Development</h4>
                    <p className="text-sm text-gray-600">Learn in-demand digital skills and start your thriving career. You deserve better</p>
                  </div>
                </div>
              </div>
              
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStorySection;