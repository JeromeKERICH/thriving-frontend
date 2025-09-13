import { useState, useEffect } from 'react';

const WhySection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative py-5 md:py-10 bg-white overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 right-0 w-32 h-32 bg-[#FFA500] opacity-5 rounded-full translate-x-1/3"></div>
      <div className="absolute bottom-10 left-0 w-40 h-40 bg-[#5F9EA0] opacity-5 rounded-full -translate-x-1/3"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-6 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-800 mb-4">
            Motherhood and <span className="text-[#FFA500]"> <br/> Personal Growth</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Because you shouldn't have to choose between raising your kids and building your dreams.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Challenges Column */}
          <div className={`w-full lg:w-1/2 transform transition-all duration-1000 delay-150 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'}`}>
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-800 mb-6 pb-3 border-b border-gray-200">The Motherhood Crossroads</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  
                  <div>
                    <h4 className="font-medium text-gray-800">Cherishing the joy of raising kids</h4>
                    <p className="text-sm text-gray-600 mt-1">But wondering if there's more to your identity</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  
                  <div>
                    <h4 className="font-medium text-gray-800">Missing the fulfillment of a career</h4>
                    <p className="text-sm text-gray-600 mt-1">Longing for professional accomplishment</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  
                   
                  <div>
                    <h4 className="font-medium text-gray-800">Struggling to maintain financial independence</h4>
                    <p className="text-sm text-gray-600 mt-1">Wanting to contribute without sacrificing family time</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                 
                  <div>
                    <h4 className="font-medium text-gray-800">Seeking a way to grow without sacrificing family time</h4>
                    <p className="text-sm text-gray-600 mt-1">The eternal challenge of finding balance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Solution Column */}
          <div className={`w-full lg:w-1/2 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'}`}>
            <div className="bg-gradient-to-br from-[#f6feff] to-white p-8 rounded-2xl shadow-lg border border-gray-100 h-full flex flex-col">
              <div className="flex items-center mb-6 pb-3 border-b border-gray-200">
                
                <h3 className="text-xl font-semibold text-gray-800">Our Solution</h3>
              </div>
              
              <div className="mb-8 flex-grow">
                <p className="text-gray-700 mb-6 leading-relaxed">
                  At Thriving Moms' Space, we believe you can embrace both, the love of motherhood and the power of personal growth.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 bg-gray-900 rounded-full flex items-center justify-center mr-3 mt-1">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <p className="text-gray-700">Flexible learning that fits around your family schedule</p>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 bg-gray-900   rounded-full flex items-center justify-center mr-3 mt-1">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <p className="text-gray-700">In-demand digital skills that lead to real income</p>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 bg-gray-900   rounded-full flex items-center justify-center mr-3 mt-1">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <p className="text-gray-700">A supportive community of moms on the same journey</p>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 bg-gray-900  rounded-full flex items-center justify-center mr-3 mt-1">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <p className="text-gray-700">Guidance from mentors who've successfully made the transition</p>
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

export default WhySection;