import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    phone: "", 
    message: "", 
    howDidYouFindUs: "" 
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen py-12 relative overflow-hidden">
      {/* Animated Background Clouds */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Cloud 1 */}
        <div className="absolute top-20 left-0 w-32 h-16 bg-white opacity-20 rounded-full animate-cloud-slow">
          <div className="absolute top-4 left-4 w-8 h-8 bg-white rounded-full"></div>
          <div className="absolute top-2 left-8 w-12 h-12 bg-white rounded-full"></div>
          <div className="absolute top-6 left-16 w-10 h-10 bg-white rounded-full"></div>
        </div>
        
        {/* Cloud 2 */}
        <div className="absolute top-40 right-0 w-40 h-20 bg-white opacity-15 rounded-full animate-cloud-medium">
          <div className="absolute top-6 left-6 w-10 h-10 bg-white rounded-full"></div>
          <div className="absolute top-3 left-12 w-16 h-16 bg-white rounded-full"></div>
          <div className="absolute top-8 left-24 w-12 h-12 bg-white rounded-full"></div>
        </div>
        
        {/* Cloud 3 */}
        <div className="absolute top-80 left-1/4 w-36 h-18 bg-white opacity-25 rounded-full animate-cloud-fast">
          <div className="absolute top-4 left-4 w-10 h-10 bg-white rounded-full"></div>
          <div className="absolute top-2 left-10 w-14 h-14 bg-white rounded-full"></div>
          <div className="absolute top-6 left-20 w-8 h-8 bg-white rounded-full"></div>
        </div>
        
        {/* Cloud 4 */}
        <div className="absolute top-60 right-1/3 w-28 h-14 bg-white opacity-20 rounded-full animate-cloud-slow">
          <div className="absolute top-3 left-3 w-8 h-8 bg-white rounded-full"></div>
          <div className="absolute top-1 left-8 w-12 h-12 bg-white rounded-full"></div>
          <div className="absolute top-5 left-16 w-6 h-6 bg-white rounded-full"></div>
        </div>
        
        {/* Cloud 5 */}
        <div className="absolute top-32 left-1/2 w-44 h-22 bg-white opacity-18 rounded-full animate-cloud-medium">
          <div className="absolute top-6 left-6 w-12 h-12 bg-white rounded-full"></div>
          <div className="absolute top-3 left-14 w-18 h-18 bg-white rounded-full"></div>
          <div className="absolute top-8 left-28 w-10 h-10 bg-white rounded-full"></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 w-4 h-4 bg-blue-200 rounded-full opacity-60 animate-bounce"></div>
        <div className="absolute top-1/3 right-20 w-3 h-3 bg-purple-200 rounded-full opacity-50 animate-bounce animation-delay-1000"></div>
        <div className="absolute top-2/3 left-20 w-2 h-2 bg-pink-200 rounded-full opacity-70 animate-bounce animation-delay-2000"></div>
        <div className="absolute top-3/4 right-10 w-5 h-5 bg-indigo-200 rounded-full opacity-40 animate-bounce animation-delay-3000"></div>
      </div>

      <div className="relative max-w-2xl mx-auto px-4 z-10">
        <h1 className="text-4xl font-bold text-blue-700 mb-8 text-center">Contact Us</h1>
        
        {/* Contact Information Card */}
        <div className="mb-8 bg-white/90 backdrop-blur-sm rounded-lg shadow-xl p-6 border border-white/20">
          <div className="mb-3">
            <span className="font-semibold text-gray-800">Address:</span> 
            <span className="ml-2 text-gray-700">Dillibazar, 32- Kathmandu</span>
          </div>
          <div className="mb-3">
            <span className="font-semibold text-gray-800">Support Email:</span> 
            <span className="ml-2 text-gray-700">contact@mindspace.com</span>
          </div>
          <div className="mb-3">
            <span className="font-semibold text-gray-800">Phone:</span> 
            <span className="ml-2 text-gray-700">+977 9701711474</span>
          </div>
        </div>

        {/* Contact Form Card */}
        <form className="bg-white/90 backdrop-blur-sm rounded-lg shadow-xl p-6 border border-white/20" onSubmit={handleSubmit}>
          <h2 className="text-xl font-semibold mb-6 text-gray-800">Send us a message</h2>
          
          <div className="mb-4">
            <label className="block mb-2 font-medium text-gray-700">Name *</label>
            <input 
              type="text" 
              name="name" 
              value={form.name} 
              onChange={handleChange} 
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm" 
              required 
            />
          </div>
          
          <div className="mb-4">
            <label className="block mb-2 font-medium text-gray-700">Email *</label>
            <input 
              type="email" 
              name="email" 
              value={form.email} 
              onChange={handleChange} 
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm" 
              required 
            />
          </div>
          
          <div className="mb-4">
            <label className="block mb-2 font-medium text-gray-700">Phone Number</label>
            <input 
              type="tel" 
              name="phone" 
              value={form.phone} 
              onChange={handleChange} 
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm" 
              placeholder="Enter your phone number"
            />
          </div>
          
          <div className="mb-4">
            <label className="block mb-2 font-medium text-gray-700">How did you find us?</label>
            <select 
              name="howDidYouFindUs" 
              value={form.howDidYouFindUs} 
              onChange={handleChange} 
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm"
            >
              <option value="">Select an option</option>
              <option value="google">Google Search</option>
              <option value="social-media">Social Media</option>
              <option value="friend">Friend/Family Recommendation</option>
              <option value="advertisement">Advertisement</option>
              <option value="blog">Blog/Article</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className="mb-6">
            <label className="block mb-2 font-medium text-gray-700">Message *</label>
            <textarea 
              name="message" 
              value={form.message} 
              onChange={handleChange} 
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm" 
              rows="4" 
              required 
              placeholder="Tell us how we can help you..."
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform hover:scale-105 shadow-lg"
          >
            Send Message
          </button>
          
          {submitted && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center">
              Thank you for contacting us! We'll get back to you soon.
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Contact; 