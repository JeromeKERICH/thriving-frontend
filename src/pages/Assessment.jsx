import { useState, useEffect } from "react";
import { useNavigate} from "react-router-dom";

export default function AssessmentPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [])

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

  const navigate = useNavigate();


  useEffect(() => {
    // Add any initialization logic here
  }, []);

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
    window.scrollTo(0, 0);
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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
        // Optionally redirect to a thank you page
        // router.push("/thank-you");
      } else {
        alert("❌ Something went wrong!");
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Progress steps
  const steps = [
    { number: 1, title: "Personal Info", description: "Let's get to know you better" },
    { number: 2, title: "Your Goals", description: "What would you like to achieve?" },
    { number: 3, title: "Availability", description: "Your schedule and interests" },
    { number: 4, title: "Review", description: "Confirm your information" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
        <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center text-[#5F9EA0] hover:text-[#7fb2b4] mb-6 transition-colors duration-300"
          >
            {/* back arrow */}
            Back 
          </button>
          
          <h1 className="text-2xl font-serif font-bold text-gray-800 mb-4">
            Career Assessment
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take the first step toward balancing motherhood with a fulfilling career
          </p>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex justify-between relative mb-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex flex-col items-center z-10 relative flex-1">
                <div className={`w-6 h-6 rounded-full flex items-center text-sm justify-center text-lg font-semibold ${
                  currentStep >= step.number 
                    ? 'bg-[#5F9EA0] text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {step.number}
                </div>
                <span className="text-sm font-medium text-gray-700 mt-2 text-center px-2">
                  {step.title}
                </span>
                <span className="text-xs text-gray-500 mt-1 hidden md:block">
                  {step.description}
                </span>
              </div>
            ))}
            {/* Progress line */}
            <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 -z-10">
              <div 
                className="h-full bg-[#5F9EA0] transition-all duration-500" 
                style={{ width: `${(currentStep - 1) / (steps.length - 1) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div className="text-center mt-4">
            <p className="text-sm text-gray-500">
              Step {currentStep} of {steps.length}
            </p>
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Info */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-2">Personal Information</h2>
                  <p className="text-gray-600">Let's get to know you better</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-2">Your Goals & Challenges</h2>
                  <p className="text-gray-600">What would you like to achieve?</p>
                </div>
                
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
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-2">Availability & Skills</h2>
                  <p className="text-gray-600">Help us understand your schedule and interests</p>
                </div>
                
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                    {['Writing', 'Digital Marketing', 'Graphic Design', 'Virtual Assistance', 'Social Media', 'Web Development', 'Data Entry', 'Project Management'].map(skill => (
                      <label key={skill} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200">
                        <input
                          type="checkbox"
                          name="skills"
                          value={skill}
                          onChange={handleArrayChange}
                          checked={formData.skills.includes(skill)}
                          className="rounded text-[#5F9EA0] focus:ring-[#5F9EA0] h-4 w-4"
                        />
                        <span className="text-gray-700">{skill}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Areas of Interest (Select all that apply)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                    {['Freelancing', 'Starting a Business', 'Remote Work', 'Part-time Work', 'Career Change', 'Skill Development'].map(interest => (
                      <label key={interest} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200">
                        <input
                          type="checkbox"
                          name="interests"
                          value={interest}
                          onChange={handleArrayChange}
                          checked={formData.interests.includes(interest)}
                          className="rounded text-[#5F9EA0] focus:ring-[#5F9EA0] h-4 w-4"
                        />
                        <span className="text-gray-700">{interest}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {currentStep === 4 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-2">Review Your Information</h2>
                  <p className="text-gray-600">Please review your details before submitting</p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Personal Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Name</p>
                      <p className="font-medium">{formData.name || "Not provided"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium">{formData.email || "Not provided"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-medium">{formData.phone || "Not provided"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Current Stage</p>
                      <p className="font-medium">{formData.stage ? formData.stage.charAt(0).toUpperCase() + formData.stage.slice(1) : "Not provided"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Time Availability</p>
                      <p className="font-medium">{formData.timeAvailability || "Not provided"}</p>
                    </div>
                  </div>
                  
                  {formData.skills.length > 0 && (
                    <div className="mt-6">
                      <p className="text-sm text-gray-600">Skills Interested In</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {formData.skills.map(skill => (
                          <span key={skill} className="bg-[#5F9EA0] bg-opacity-10 text-white px-3 py-1 rounded-full text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {formData.interests.length > 0 && (
                    <div className="mt-4">
                      <p className="text-sm text-gray-600">Areas of Interest</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {formData.interests.map(interest => (
                          <span key={interest} className="bg-[#FFA500] bg-opacity-10 text-white px-3 py-1 rounded-full text-sm">
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                  <h4 className="font-medium text-blue-800 mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
                    </svg>
                    Next Steps
                  </h4>
                  <p className="text-blue-700">
                    After submitting, one of our advisors will contact you within 24 hours to discuss your personalized program recommendations.
                  </p>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Navigation Buttons */}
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