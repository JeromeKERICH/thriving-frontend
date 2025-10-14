import React, { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Liz Mwangi",
    text: "We learnt, we laughed, some cried, we networked, and we played. For those who find it so hard to make friends, moms made it so easy for us. Thank you so much, Thriving Moms' Space. I'm glad I came.",
    image: "/assets/liz.PNG"
  },
  {
    name: "Esther Wamaitha",
    text: "Hello TMS. I want to say a big thank you for last weekend. It meant so much to me to step out after almost 8 months of being indoors. And I couldn't have asked for a better group to spend the day with.",
    image: "/assets/ester.PNG"
  },
  {
    name: "Grace Nyambura",
    text: "Saturday was nothing short of refreshing. I had the privilege of attending an event by Thriving Moms' Space. And oh, we did have fun. More importantly, we left with lessons that I believe every leader, mom, and entrepreneur can take into the new week.",
    image: "/assets/grace.PNG"
  },
  {
    name: "Hottensia Mugure",
    text: "My experience at the Saturday event was nothing short of amazing. I felt so connected being in a space with other moms, sharing stories, learning, and simply enjoying the moment.",
    image: "/assets/host.PNG"
  },
  {
    name: "Mary Muigai",
    text: "Dear TMS moms, you've successfully redeemed the energy reserved for the day. It's now below 2MBs. I truly cherish your love, networking, and amazing energy. My expectations were exceeded. Thank you, thank you, thank you!",
    image: "/assets/muigai.PNG"
  },
  {
    name: "Sarah Makena",
    text: "On Saturday, I had the opportunity to attend the Thriving Moms' event, and it was such a beautiful experience. The sessions were inspiring, practical, and uplifting.",
    image: "/assets/sarah.PNG"
  },
  {
    name: "Lucy Wanjiku",
    text: "The event on Saturday was a beautiful one. I enjoyed every bit of the event, from the speakers to the outdoor events. It was a refreshing time and a place of bonding.",
    image: "/assets/lucyw.PNG"
  },
  {
    name: "Mary Wangari",
    text: "Hello moms, first is to thank God for giving us a very wonderful day. I enjoyed every bit of it. I learned, laughed, played, and bonded with other moms. The speakers were amazing.",
    image: "/assets/mary.PNG"
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="py-5 bg-gradient-to-br from-white to-gray-50" id="testimonials">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-4">
            What Our Moms Say
          </h2>
          <p className="text-l md:text-xl text-gray-600 max-w-2xl mx-auto">
            Real stories from amazing mothers who experienced our events
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="relative bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Profile Image */}
            <div className="flex-shrink-0">
              <div className="relative">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-[#5F9EA0] shadow-lg"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#FFA500] rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="flex-grow text-center lg:text-left">
              <div className="mb-6">
                <svg className="w-8 h-8 text-[#5F9EA0] opacity-50 mb-4 mx-auto lg:mx-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z"/>
                </svg>
                <p className="text-l md:text-xl text-gray-700 leading-relaxed italic">
                  "{testimonials[currentIndex].text}"
                </p>
              </div>
              
              <div>
                <h4 className="md:text-2xl text-l font-semibold text-gray-800 mb-2">
                  {testimonials[currentIndex].name}
                </h4>
                
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center lg:justify-end mt-8 space-x-4">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:text-[#5F9EA0] hover:border-[#5F9EA0] transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
              </svg>
            </button>
            
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:text-[#5F9EA0] hover:border-[#5F9EA0] transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Grid of All Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-6 shadow-sm border-2 transition-all duration-300 cursor-pointer hover:shadow-md ${
                index === currentIndex 
                  ? 'border-[#5F9EA0] shadow-md' 
                  : 'border-transparent hover:border-gray-200'
              }`}
              onClick={() => goToTestimonial(index)}
            >
              <div className="flex items-start space-x-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div>
                  <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-[#5F9EA0]">Event Attendee</p>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        {/* Auto-play Toggle */}
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-full text-gray-600 hover:text-[#5F9EA0] transition-colors duration-300"
          >
            <span className="text-sm">{isAutoPlaying ? 'Pause' : 'Play'} Auto-scroll</span>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              {isAutoPlaying ? (
                <path d="M6 4h4v16H6zM14 4h4v16h-4z"/>
              ) : (
                <path d="M8 5v14l11-7z"/>
              )}
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;