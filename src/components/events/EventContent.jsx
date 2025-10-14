import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from "axios";

const EventsContent = () => {
  const [activeTab, setActiveTab] = useState('previous');
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImageIndex, setLightboxImageIndex] = useState(0);

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/subscribe", { email });
      setMessage(res.data.message);
      setEmail("");
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };



  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Auto-play slider
  useEffect(() => {
    if (!isPlaying || lightboxOpen) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % eventImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPlaying, lightboxOpen]);

  const upcomingEvent = null;

  const eventImages = [
    "/assets/t4.jpg",
    "/assets/t2.jpg",
    "/assets/t6.jpg",
    "/assets/t3.jpg",
    "/assets/t5.jpg",
    "/assets/e1.jpg",
    "/assets/t1.jpg", 
    
  ];

  const previousEvents = [
     {
      id: 1,
      title: "Modern Moms Summit",
      date: "September 13, 2025",
      venue: "Teliza Beach Garden",
      highlights: [
        "Building your brand as a mom entrepreneur",
        "Financial planning for flexible careers",
        "Time management strategies for busy moms",
        "Success stories from thriving mompreneurs", 
        "Interactive workshop on balancing motherhood and career",
        "Networking session with like-minded moms",
        "Skill-building activities for personal growth",
        "Q&A session with successful mom entrepreneurs"
      ],
      media: eventImages.slice(2, 6, 3, 4)
    },
    
   
  ];

  

  const openLightbox = (eventIndex, imageIndex) => {
    setLightboxImageIndex(imageIndex);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextLightboxImage = () => {
    setLightboxImageIndex((prev) => (prev + 1) % eventImages.length);
  };

  const prevLightboxImage = () => {
    setLightboxImageIndex((prev) => (prev - 1 + eventImages.length) % eventImages.length);
  };

 
  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [lightboxOpen]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8fafc] to-[#f0f4f8]">
      
      {/* Navigation Tabs */}
      <section className="py-3 bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-2xl w-fit mx-auto">
            <button
              onClick={() => setActiveTab('previous')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 text-sm md:text-base ${
                activeTab === 'previous'
                  ? 'bg-white text-[#5F9EA0] shadow-md'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Previous Events
            </button>
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 text-sm md:text-base ${
                activeTab === 'upcoming'
                  ? 'bg-white text-[#5F9EA0] shadow-md'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Upcoming Events
            </button>
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Previous Events */}
          {activeTab === 'previous' && (
            <div className="space-y-12">
              {previousEvents.map((event, index) => (
                <div 
                  key={event.id}
                  className={`bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-1000 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="p-3 md:p-8">
                    <div className="flex flex-col lg:flex-row gap-8">
                      {/* Event Details */}
                      <div className="lg:w-1/2">
                        <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-800 mb-4">{event.title}</h2>
                        <div className="flex flex-col sm:flex-row sm:items-center text-gray-600 mb-6 space-y-2 sm:space-y-0">
                          <div className="flex items-center mr-6">
                            <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                            </svg>
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center">
                            <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                            </svg>
                            <span>{event.venue}</span>
                          </div>
                        </div>

                        <div className="mb-6">
                          <h3 className="text-xl font-semibold text-gray-800 mb-4">Event Highlights</h3>
                          <div className="space-y-3">
                            {event.highlights.map((highlight, idx) => (
                              <div key={idx} className="flex items-start">
                                <svg className="w-5 h-5 text-[#5F9EA0] mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                                </svg>
                                <span className="text-gray-700">{highlight}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Event Gallery */}
                      <div className="lg:w-1/2">
                        <div className="bg-gray-50 rounded-xl p-2 md:p-6">
                          <h4 className="font-semibold text-gray-800 mb-4">Event Gallery</h4>
                          
                          {/* Main Gallery Image with Slider */}
                          <div className="relative mb-4 rounded-lg overflow-hidden group">
                            <img
                              src={event.media[0]}
                              alt={`${event.title} main`}
                              className="w-full h-48 md:h-64 object-cover cursor-pointer transition-transform duration-300 group-hover:scale-105"
                              onClick={() => openLightbox(event.id, 0)}
                            />
                           
                          </div>
                          
                          {/* Thumbnail Grid */}
                          <div className="grid grid-cols-3 gap-2">
                            {event.media.slice(1).map((media, idx) => (
                              <div key={idx} className="relative group rounded-lg overflow-hidden">
                                <img
                                  src={media}
                                  alt={`${event.title} gallery ${idx + 2}`}
                                  className="w-full h-20 object-cover cursor-pointer transition-transform duration-300 group-hover:scale-110"
                                  onClick={() => openLightbox(event.id, idx + 1)}
                                />
                                
                              </div>
                            ))}
                          </div>
                          
                          <button 
                            onClick={() => openLightbox(event.id, 0)}
                            className="w-full mt-4 px-4 py-3 bg-[#5F9EA0] text-white rounded-lg font-medium hover:bg-[#4a8c8e] transition-all duration-300 flex items-center justify-center"
                          >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5"></path>
                            </svg>
                            View Full Gallery
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Upcoming Events */}
          {activeTab === 'upcoming' && (
            <div className={`max-w-2xl mx-auto transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}>
              {upcomingEvent ? (
                <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 text-center">
                  {/* ... upcoming event content ... */}
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 text-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-[#5F9EA0] to-[#7fb2b4] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 md:w-10 md:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-800 mb-4">Something Exciting is Coming!</h2>
                  <p className="text-gray-600 mb-6 md:mb-8">
                    Be the first to know when the next Thriving Moms Space event is announced. Get updates straight to your inbox.
                  </p>
                  
                  {/* Event Preview Gallery */}
                  
                   
                  
                  <form onSubmit={handleEmailSubmit} className="space-y-4">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="flex-grow px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#5F9EA0] focus:border-transparent text-sm md:text-base"
                        required
                      />
                      <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-3 bg-gradient-to-r from-[#5F9EA0] to-[#7fb2b4] text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 whitespace-nowrap text-sm md:text-base"
                      >
                        {loading ? "Submitting..." : "Notify Me"}
                      </button>
                    </div>
                    {message && <p className="text-sm text-center text-gray-700">{message}</p>}
    </form>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-6xl max-h-full w-full">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white hover:bg-opacity-70 transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>

            {/* Navigation Arrows */}
            <button
              onClick={prevLightboxImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white hover:bg-opacity-70 transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
              </svg>
            </button>

            <button
              onClick={nextLightboxImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white hover:bg-opacity-70 transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>

            {/* Main Image */}
            <div className="flex items-center justify-center h-full">
              <img
                src={eventImages[lightboxImageIndex]}
                alt={`Event gallery ${lightboxImageIndex + 1}`}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
            </div>

            {/* Thumbnail Strip */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 bg-black bg-opacity-50 rounded-lg p-2">
              {eventImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setLightboxImageIndex(index)}
                  className={`w-12 h-12 rounded overflow-hidden transition-all duration-300 ${
                    index === lightboxImageIndex ? 'ring-2 ring-white scale-110' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

           
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <section className="py-5 md:py-10 bg-gradient-to-r from-[#5F9EA0] to-[#7fb2b4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`transform transition-all duration-1000 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-white mb-6">
              Ready to Join Our Thriving Community?
            </h2>
            <p className="text-lg md:text-xl text-white opacity-90 mb-8 md:mb-10 max-w-2xl mx-auto">
              Whether you attend our events or join our online community, you'll find the support and resources you need to thrive as both a mom and a professional.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <a href='https://chat.whatsapp.com/EAkIHDgyA6c6Oi0H2BJGwd?mode=ems_wa_t' className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-[#FFA500] to-[#FFD700] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-sm md:text-base">
                Join Our Community
              </a>
              <Link to="/programs" className="px-6 md:px-8 py-3 md:py-4 bg-white bg-opacity-20 backdrop-blur-sm text-gray-700 font-semibold rounded-full border-2 border-white border-opacity-30 hover:border-opacity-60 transition-all duration-300 text-sm md:text-base">
                Explore Programs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventsContent;