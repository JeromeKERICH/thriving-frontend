import { useState, useEffect } from "react";

export default function AssessmentFormModal({ isOpen, onClose }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    stage: "",
    goals: "",
    challenges: "",
    timeAvailability: "",
    skills: [],
    interests: []
  });

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setCurrentStep(1); // Reset to first step when modal opens
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleArrayChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setFormData({ 
        ...formData, 
        [e.target.name]: [...formData[e.target.name], value] 
      });
    } else {
      setFormData({ 
        ...formData, 
        [e.target.name]: formData[e.target.name].filter(item => item !== value) 
      });
    }
  };

  const nextStep = () => {
    setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Submit logic here
    try {
      const res = await fetch("http://localhost:5000/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("✅ Assessment submitted successfully! You will receive a confirmation email soon.");
        setFormData({ 
          name: "", 
          email: "", 
          phone: "", 
          stage: "", 
          goals: "",
          challenges: "",
          timeAvailability: "",
          skills: [],
          interests: []
        });
        setCurrentStep(1);
        onClose();
      } else {
        alert("❌ Something went wrong!");
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (!isOpen) return null;

  // Progress steps
  const steps = [
    { number: 1, title: "Personal Info" },
    { number: 2, title: "Your Goals" },
    { number: 3, title: "Availability" },
    { number: 4, title: "Review" }
  ];

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50 backdrop-blur-sm p-4 pt-50 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-auto my-8 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header with progress */}
        <div className="bg-gradient-to-r from-[#5F9EA0] to-[#7fb2b4] p-3 text-white flex-shrink-0">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-serif font-bold">Career Assessment</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-[#FFD700] transition-colors duration-300"
              aria-label="Close modal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          
          {/* Progress Steps */}
          <div className="flex justify-between relative">
            {steps.map((step, index) => (
              <div key={step.number} className="flex flex-col items-center z-10 relative">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-sm font-semibold ${
                  currentStep >= step.number 
                    ? 'bg-white text-[#5F9EA0]' 
                    : 'bg-white/30 text-white'
                }`}>
                  {step.number}
                </div>
                <span className="text-xs mt-2 text-white/90 hidden sm:block">{step.title}</span>
              </div>
            ))}
            {/* Progress line */}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-white/30 -z-10">
              <div 
                className="h-full bg-white transition-all duration-500" 
                style={{ width: `${(currentStep - 1) / (steps.length - 1) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Scrollable Form Content */}
        <div className="overflow-y-auto flex-grow p-6">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Info */}
            {currentStep === 1 && (
              <div className="space-y-5 animate-fadeIn">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Personal Information</h3>
                <p className="text-gray-600 mb-6">Let's get to know you better</p>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#5F9EA0] focus:border-transparent transition-all duration-300"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#5F9EA0] focus:border-transparent transition-all duration-300"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#5F9EA0] focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Goals and Challenges */}
            {currentStep === 2 && (
              <div className="space-y-5 animate-fadeIn">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Your Goals & Challenges</h3>
                <p className="text-gray-600 mb-6">What would you like to achieve?</p>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Stage *
                  </label>
                  <select
                    name="stage"
                    value={formData.stage}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#5F9EA0] focus:border-transparent transition-all duration-300 appearance-none bg-white"
                    required
                  >
                    <option value="">Select your current stage</option>
                    <option value="exploring">Exploring talents</option>
                    <option value="learning">Learning new skills</option>
                    <option value="mentorship">Looking for mentorship</option>
                    <option value="freelancing">Ready to start freelancing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Goals *
                  </label>
                  <textarea
                    name="goals"
                    placeholder="What would you like to achieve? What are your career aspirations?"
                    value={formData.goals}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#5F9EA0] focus:border-transparent transition-all duration-300 h-32"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Biggest Challenges
                  </label>
                  <textarea
                    name="challenges"
                    placeholder="What challenges are you facing in balancing motherhood and career?"
                    value={formData.challenges}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#5F9EA0] focus:border-transparent transition-all duration-300 h-24"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Availability and Skills */}
            {currentStep === 3 && (
              <div className="space-y-5 animate-fadeIn">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Availability & Skills</h3>
                <p className="text-gray-600 mb-6">Help us understand your schedule and interests</p>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weekly Time Availability *
                  </label>
                  <select
                    name="timeAvailability"
                    value={formData.timeAvailability}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#5F9EA0] focus:border-transparent transition-all duration-300 appearance-none bg-white"
                    required
                  >
                    <option value="">Select your availability</option>
                    <option value="1-5">1-5 hours per week</option>
                    <option value="5-10">5-10 hours per week</option>
                    <option value="10-15">10-15 hours per week</option>
                    <option value="15+">15+ hours per week</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Skills You're Interested In (Select all that apply)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                    {['Writing', 'Digital Marketing', 'Graphic Design', 'Virtual Assistance', 'Social Media', 'Web Development', 'Data Entry', 'Project Management'].map(skill => (
                      <label key={skill} className="flex items-center space-x-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input
                          type="checkbox"
                          name="skills"
                          value={skill}
                          onChange={handleArrayChange}
                          checked={formData.skills.includes(skill)}
                          className="rounded text-[#5F9EA0] focus:ring-[#5F9EA0]"
                        />
                        <span className="text-sm text-gray-700">{skill}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Areas of Interest (Select all that apply)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                    {['Freelancing', 'Starting a Business', 'Remote Work', 'Part-time Work', 'Career Change', 'Skill Development'].map(interest => (
                      <label key={interest} className="flex items-center space-x-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input
                          type="checkbox"
                          name="interests"
                          value={interest}
                          onChange={handleArrayChange}
                          checked={formData.interests.includes(interest)}
                          className="rounded text-[#5F9EA0] focus:ring-[#5F9EA0]"
                        />
                        <span className="text-sm text-gray-700">{interest}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {currentStep === 4 && (
              <div className="space-y-5 animate-fadeIn">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Review Your Information</h3>
                <p className="text-gray-600 mb-6">Please review your details before submitting</p>
                
                <div className="bg-gray-50 p-4 rounded-xl">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium">{formData.name || "Not provided"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Email:</span>
                      <span className="font-medium">{formData.email || "Not provided"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span className="font-medium">{formData.phone || "Not provided"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Current Stage:</span>
                      <span className="font-medium">{formData.stage ? formData.stage.charAt(0).toUpperCase() + formData.stage.slice(1) : "Not provided"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time Availability:</span>
                      <span className="font-medium">{formData.timeAvailability || "Not provided"}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <h4 className="font-medium text-blue-800 mb-2">Next Steps:</h4>
                  <p className="text-sm text-blue-700">
                    After submitting, one of our advisors will contact you within 24 hours to discuss your personalized program recommendations.
                  </p>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Fixed Footer with Navigation */}
        <div className="bg-white border-t border-gray-200 p-6 flex-shrink-0">
          <div className="flex justify-between">
            <div>
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-all duration-300"
                >
                  Back
                </button>
              )}
            </div>
            
            <div className="flex gap-3">
              {currentStep < steps.length ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-6 py-3 bg-gradient-to-r from-[#5F9EA0] to-[#7fb2b4] text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  onClick={handleSubmit}
                  className="px-6 py-3 bg-gradient-to-r from-[#FFA500] to-[#FFD700] text-white font-medium rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                >
                  Submit Assessment
                </button>
              )}
            </div>
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">
              Step {currentStep} of {steps.length}
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}