import React from 'react';
import { Search, Calendar, User, ArrowRight, BookOpen } from 'lucide-react';

const Blog = () => {
  const blogPosts = [
    {
      title: "How AI Helps SA Businesses Overcome Economic Challenges",
      excerpt: "Discover how South African businesses are using AI to navigate economic uncertainty, reduce costs, and maintain competitiveness in challenging times.",
      author: "Enrique Caixeiro",
      date: "March 15, 2024",
      category: "Strategy",
      readTime: "5 min read",
      image: "https://images.pexels.com/photos/3184419/pexels-photo-3184419.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Building Loyal Customer Bases with AI Chatbots in South Africa",
      excerpt: "Learn how AI chatbots are revolutionizing customer service for SA businesses, supporting multiple languages and cultural contexts.",
      author: "Enrique Caixeiro",
      date: "March 10, 2024",
      category: "Technology",
      readTime: "7 min read",
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Simple AI Strategies for Content Domination",
      excerpt: "Master the art of AI-powered content creation that resonates with South African audiences and drives business growth.",
      author: "Enrique Caixeiro",
      date: "March 5, 2024",
      category: "Content",
      readTime: "6 min read",
      image: "https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  const categories = ["All", "Strategy", "Technology", "Content", "Case Studies", "Industry Insights"];

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <BookOpen className="h-12 w-12 text-gold mr-4" />
            <h2 className="text-4xl sm:text-5xl font-bold text-black">
              Strategic <span className="text-gold">Intelligence</span>
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Battle-tested insights and strategies from the front lines of AI transformation 
            in South African businesses.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          {/* Search Bar */}
          <div className="lg:w-1/2">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for insights..."
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="lg:w-1/2">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gold hover:bg-gold/10 rounded-lg transition-colors duration-200"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post, index) => (
            <article key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group">
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-gold text-black px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-black mb-3 group-hover:text-gold transition-colors duration-200">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                {/* Meta Information */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <span className="text-gold font-medium">{post.readTime}</span>
                </div>

                {/* Read More Button */}
                <button className="flex items-center text-gold font-semibold hover:text-gold/80 transition-colors duration-200 group">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gray-50 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-black mb-4">
            Stay Ahead of the <span className="text-gold">Battle</span>
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Get weekly insights on AI trends, South African business strategies, and exclusive case studies 
            delivered straight to your inbox.
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent outline-none"
            />
            <button className="bg-gold text-black px-6 py-3 rounded-lg font-semibold hover:bg-gold/90 transition-colors duration-200">
              Subscribe
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Join 500+ South African business leaders who trust our insights.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Blog;