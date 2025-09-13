import { useState, useEffect } from 'react';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative py-5 md:py-10 bg-white overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-[#5F9EA0] opacity-5 rounded-full translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#FFA500] opacity-5 rounded-full -translate-x-1/3 translate-y-1/3"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Content Section */}
          <div className="w-full">
            <div className={`mb-4 transform transition-all duration-1000 delay-150 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-center font-serif font-bold text-gray-800 mb-6">
                Our story of <span className='text-[#FFA500]'>Transformation</span>
              </h2>
            </div>
            
            <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Thriving Moms' Space was born from a personal journey of transformation and empowerment. Our Founder, Lucy Kariuki, faced a common dilemma shared by many young moms. Fresh out of university and a new mom to a beautiful girl, Lucy found herself at a crossroads.
              </p>
              
              <p className="text-gray-700 mb-6 leading-relaxed">
                Her career aspirations seemed at odds with her desire to be present for her child's early years. Determined to find a solution, Lucy explored opportunities that would allow her to earn income without sacrificing time with her daughter.
              </p>
              
              <div className="bg-[#fef6e6] p-6 rounded-2xl border-l-4 border-gray-900 mb-6">
                <p className="text-gray-800 italic">
                  "My breakthrough came when a friend introduced me to the world of online writing. This discovery changed everything. I not only found a way to earn money from home but also discovered a passion for digital content creation."
                </p>
              </div>
              
              <p className="text-gray-700 mb-8 leading-relaxed">
                As she honed her skills and built her client base, Lucy experienced firsthand the joy of thriving as a mother and professional. Inspired by her journey, Lucy founded Thriving Moms' Space with a clear vision: to help other young mothers discover their potential and build flexible careers that complement their family life.
              </p>
              
            </div>
          </div>
        
        </div>
    </section>
  );
};

export default AboutSection;