import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ProgramsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeProgram, setActiveProgram] = useState(0);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: '',
    message: ''
  });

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
      features: [
        "Comprehensive skills assessment",
        "Personalized career roadmap",
        "One-on-one discovery sessions",
        "Market opportunity analysis"
      ],
      duration: "4 weeks",
      price: "Free Assessment",
      outcome: "Clarity on your skills and confidence to start.",
      color: "from-[#FFA500] to-[#FFD700]",
      accentColor: "#FFA500",
      link: "/programs/discover"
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
      features: [
        "Hands-on project-based learning",
        "Industry expert mentorship",
        "Portfolio development",
        "Job placement support"
      ],
      duration: "12 weeks",
      price: "KES 15,000",
      outcome: "Practical skills that position you for online work opportunities.",
      color: "from-[#FFA500] to-[#FFD700]",
      accentColor: "#FFA500",
      link: "/programs/thrive"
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
        "Feedback and accountability sessions",
      ],
      features: [
        "Weekly one-on-one sessions",
        "Personalized career strategy",
        "Progress tracking",
        "Networking opportunities"
      ],
      duration: "8 weeks",
      price: "KES 25,000",
      outcome: "Direct support to avoid mistakes and accelerate progress.",
      color: "from-[#FFA500] to-[#FFD700]",
      accentColor: "#FFA500",
      link: "/programs/mentorship"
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
      features: [
        "Advanced business development",
        "Client acquisition strategies",
        "Portfolio optimization",
        "Ongoing community access"
      ],
      duration: "16 weeks",
      price: "KES 35,000",
      outcome: "Financial independence with a flexible, home-based career.",
      color: "from-[#FFA500] to-[#FFD700]",
      accentColor: "#FFA500", 
      link: "/programs/pro"
    }
  ];

  const openModal = (program) => {
    setSelectedProgram(program);
    setFormData(prev => ({ ...prev, program: program.title }));
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProgram(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      program: '',
      message: ''
    });
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Handle form submission
    try {
      const response = await fetch('http://localhost:5000/api/program-registration', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Registration submitted successfully! We will contact you soon.');
        closeModal();
      } else {
        alert('Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Registration failed. Please try again.');
    }
    setLoading(false);

  };

  



  return (
    <>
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
                  
                  {/* Quick Info */}
                  <div className="flex justify-between items-center mb-4 text-sm">
                    <div className="flex items-center text-gray-600">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      {program.duration}
                    </div>
                    <div className="font-semibold text-[#FFA500]">
                      {program.price}
                    </div>
                  </div>
                  
                  {/* Benefits */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-3 flex items-center">
                      <span 
                        className={`w-4 h-0.5 ${activeProgram === index ? 'w-8' : 'w-4'} transition-all duration-300 mr-2`} 
                        style={{ backgroundColor: program.accentColor }}
                      ></span>
                      Key Benefits
                    </h4>
                    <ul className="space-y-2">
                      {program.benefits.slice(0, 2).map((benefit, i) => (
                        <li key={i} className="flex items-start">
                          <svg className="w-4 h-4 text-[#5F9EA0] mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                          </svg>
                          <span className="text-sm text-gray-600">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <button 
                    onClick={() => openModal(program)}
                    className={`w-full inline-flex items-center justify-center px-5 py-3 rounded-full text-sm font-medium text-white transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-md group`}
                    style={{ 
                      background: `linear-gradient(to right, ${program.accentColor}, ${program.accentColor}dd)`
                    }}
                  >
                    Register Now
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className={`text-center mt-16 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
            <p className="text-gray-600 mb-6">Not sure which program is right for you?</p>
            <Link 
              to="/assessment"
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-[#FFA500] to-[#FFD700] text-white font-medium rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
            >
              Take Our Assessment
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Program Details Modal */}
      {isModalOpen && selectedProgram && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-auto my-8 overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#5F9EA0] to-[#7fb2b4] p-6 text-white flex-shrink-0">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif font-bold">{selectedProgram.title}</h2>
                <button
                  onClick={closeModal}
                  className="text-white hover:text-[#FFD700] transition-colors duration-300"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
              <p className="text-white/90 mt-2">{selectedProgram.subtitle}</p>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto flex-grow p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Program Details */}
                <div>
                  <img 
                    src={selectedProgram.image} 
                    alt={selectedProgram.title}
                    className="w-full h-48 object-cover rounded-xl mb-6"
                  />
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-sm text-gray-600">Duration</div>
                      <div className="font-semibold">{selectedProgram.duration}</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-sm text-gray-600">Investment</div>
                      <div className="font-semibold text-[#FFA500]">{selectedProgram.price}</div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Program Description</h3>
                    <p className="text-gray-700">{selectedProgram.description}</p>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">What You'll Achieve</h3>
                    <p className="text-gray-700 bg-yellow-50 p-4 rounded-lg border-l-4 border-[#FFD700]">
                      {selectedProgram.outcome}
                    </p>
                  </div>
                </div>

                {/* Program Features & Registration Form */}
                <div>
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Program Features</h3>
                    <div className="space-y-3">
                      {selectedProgram.features.map((feature, index) => (
                        <div key={index} className="flex items-start">
                          <svg className="w-5 h-5 text-[#5F9EA0] mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                          </svg>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Benefits</h3>
                    <div className="space-y-2">
                      {selectedProgram.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-start">
                          <svg className="w-4 h-4 text-[#FFA500] mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                          </svg>
                          <span className="text-sm text-gray-600">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Registration Form */}
              <div className="border-t pt-6 mt-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Register for {selectedProgram.title}</h3>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleFormChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#5F9EA0] focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleFormChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#5F9EA0] focus:border-transparent"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleFormChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#5F9EA0] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Selected Program</label>
                      <input
                        type="text"
                        value={selectedProgram.title}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50"
                        disabled
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Additional Message (Optional)</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleFormChange}
                      rows="3"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#5F9EA0] focus:border-transparent"
                      placeholder="Tell us about your goals or any questions you have..."
                    />
                  </div>

                  

                    <button
                    type="submit"
                    disabled={loading}
                    
                    className="w-full px-6 py-4 bg-gradient-to-r from-[#FFA500] to-[#FFD700] text-white font-semibold rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                  >
                   
                    {loading ? 'Submitting...' : 'Submit Registration'}
                  </button>

                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProgramsSection;