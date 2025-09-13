import { useState, useEffect } from 'react';

const ProgramsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeProgram, setActiveProgram] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const programs = [
    {
      id: 1,
      title: "Discover Program",
      subtitle: "Finding Your Talents",
      description: "Moms unsure where to start or looking to uncover hidden strengths.",
      image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      benefits: [
        "Personalized Skill Development (talent discovery + assessments)",
        "Guidance on aligning passions with market opportunities",
        "Introduction to flexible career paths"
      ],
      outcome: "Clarity on your skills and confidence to start.",
      color: "from-[#5F9EA0] to-[#7fb2b4]",
      accentColor: "#5F9EA0"
    },
    {
      id: 2,
      title: "Thrive Program",
      subtitle: "Learn & Grow",
      description: "Moms ready to build in-demand digital skills.",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      benefits: [
        "Business Skills (Content Writing, Copywriting, Digital Marketing, Virtual Assistance)",
        "Flexible Learning Options (self-paced, mom-friendly)",
        "Supportive Community (peer accountability + encouragement)"
      ],
      outcome: "Practical skills that position you for online work opportunities.",
      color: "from-[#FFA500] to-[#FFD700]",
      accentColor: "#FFA500"
    },
    {
      id: 3,
      title: "Mentorship Program",
      subtitle: "Guided by Experience",
      description: "Moms who want personalized guidance to fast-track growth.",
      image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      benefits: [
        "One-on-one Mentorship with moms who've 'been there'",
        "Career mapping and actionable strategies",
        "Feedback and accountability sessions"
      ],
      outcome: "Direct support to avoid mistakes and accelerate progress.",
      color: "from-[#9370DB] to-[#8A2BE2]",
      accentColor: "#9370DB"
    },
    {
      id: 4,
      title: "Pro Program",
      subtitle: "Build Your Flexible Career",
      description: "Moms ready to turn skills into a career or business.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      benefits: [
        "Advanced training in freelancing and entrepreneurship",
        "Building your first portfolio + client strategies",
        "Long-term community + networking opportunities"
      ],
      outcome: "Financial independence with a flexible, home-based career.",
      color: "from-[#FF6B6B] to-[#FF8E8E]",
      accentColor: "#FF6B6B"
    }
  ];

  return (
    <section className="relative py-5 md:py-10 bg-gradient-to-b from-[#f8fafc] to-[#f0f4f8] overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-[#5F9EA0] opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-[#FFA500] opacity-5 rounded-full translate-x-1/3 translate-y-1/3"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-10 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-800 mb-4">
             Built for <span className="text-[#FFA500]">Growth</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Whether you're just starting or ready to scale, our programs help you balance motherhood and career aspirations.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <div 
              key={program.id}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-700 hover:-translate-y-2 hover:shadow-xl ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setActiveProgram(index)}
            >
              {/* Program Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-black/40 to-transparent`}></div>
                <div className="absolute bottom-4 left-6">
                  <span className="text-xs font-semibold text-white bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
                    Program {program.id}
                  </span>
                </div>
              </div>
              
              {/* Program Content */}
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-gray-800 mb-1">{program.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{program.subtitle}</p>
                <p className="text-gray-700 mb-5">{program.description}</p>
                
                {/* Benefits */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-3 flex items-center">
                    <span className={`w-4 h-0.5 ${activeProgram === index ? 'w-8' : 'w-4'} transition-all duration-300 mr-2`} style={{ backgroundColor: program.accentColor }}></span>
                    Benefits
                  </h4>
                  <ul className="space-y-2">
                    {program.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="w-4 h-4 text-gray-900 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                        </svg>
                        <span className="text-sm text-gray-600">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Outcome */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h4 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-2 flex items-center">
                    <span className="w-4 h-0.5 bg-[#FFD700] mr-2"></span>
                    Outcome
                  </h4>
                  <p className="text-sm text-gray-700">{program.outcome}</p>
                </div>
                
                {/* CTA Button */}
                <a 
                  href="#" 
                  className={`inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FFA500] to-[#FFD700] text-white text-sm font-medium text-white transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-md`}
                  
                >
                  Learn More
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-16 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
          <p className="text-gray-600 mb-6">Not sure which program is right for you?</p>
          <a 
            href="#" 
            className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-[#FFA500] to-[#FFD700] text-white text-white font-medium rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
          >
            Take Our Assessment
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;