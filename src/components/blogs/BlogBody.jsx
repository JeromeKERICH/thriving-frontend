import { useState, useEffect } from 'react';

const BlogSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const blogPosts = [
    {
      id: 1,
      title: "How to Balance Motherhood and a Flexible Career",
      excerpt: "Discover practical strategies for creating a fulfilling career that works with your family's schedule, not against it.",
      author: "Lucy Kariuki",
      date: "May 15, 2023",
      image: "assets/2.jpg",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "5 In-Demand Digital Skills Moms Can Learn Today",
      excerpt: "Explore the top digital skills that offer flexibility, good income potential, and can be learned alongside parenting.",
      author: "Sarah Johnson",
      date: "June 2, 2023",
      image: "https://images.unsplash.com/photo-1593642532842-98d0fd5ebc1a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "From Stay-at-Home Mom to Digital Entrepreneur: Lucy's Journey",
      excerpt: "Follow our founder's personal journey from full-time mom to successful digital ....",
      author: "Lucy Kariuki",
      date: "April 28, 2023",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      readTime: "8 min read"
    },
   
  ];

  return (
    <section className="relative py-5 md:py-10 bg-gradient-to-b from-[#f8fafc] to-[#f0f4f8] overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-[#5F9EA0] opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-[#FFA500] opacity-5 rounded-full translate-x-1/3 translate-y-1/3"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-800 mb-4">
            Thriving<span className="text-[#FFA500]"> Articles</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Insights, stories, and advice to help you thrive as both a mom and a professional.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article 
              key={post.id}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-700 hover:-translate-y-2 hover:shadow-xl ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Blog Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-semibold text-white bg-[#5F9EA0] px-3 py-1 rounded-full">
                    {post.readTime}
                  </span>
                </div>
              </div>
              
              {/* Blog Content */}
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-gray-800 mb-3 hover:text-[#5F9EA0] transition-colors duration-300">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                
                {/* Author and Date */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm text-gray-500">{post.date}</span>
                </div>
                
                {/* CTA Button */}
                <a 
                  href="#" 
                  className="inline-flex items-center font-medium rounded-full"
                >
                  Read More
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className={`text-center mt-12 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
          <a 
            href="#" 
            className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-[#5F9EA0] to-[#7fb2b4] text-white font-medium rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
          >
            View All Articles
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;