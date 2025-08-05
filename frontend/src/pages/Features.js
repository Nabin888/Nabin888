import React from "react";

const features = [
  {
    title: "Daily Mood State Selection & Tracking",
    desc: "Easily log your mood and stress level each day. Visualize your emotional trends over time with beautiful charts and insights.",
    icon: "😊",
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Mental Stress Tracking & Analysis",
    desc: "Monitor your stress levels throughout the day with advanced tracking tools. Get personalized insights and recommendations to manage stress effectively.",
    icon: "🧠",
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Sleep Hours Tracking & Quality Analysis",
    desc: "Track your sleep patterns, duration, and quality. Receive personalized tips to improve your sleep hygiene and overall well-being.",
    icon: "😴",
    color: "from-indigo-500 to-purple-500"
  },
  {
    title: "Personal Journal with Optional Prompts",
    desc: "Reflect on your day with guided prompts or free-form journaling. Keep your thoughts private and secure with end-to-end encryption.",
    icon: "📓",
    color: "from-green-500 to-teal-500"
  },
  {
    title: "Mental Health Resource Center",
    desc: "Access curated articles, videos, exercises, and expert advice to support your mental wellness journey.",
    icon: "📚",
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Anonymous Peer Support Forum",
    desc: "Connect with others, share experiences, and find support in a safe, anonymous community moderated by mental health professionals.",
    icon: "🗣️",
    color: "from-yellow-500 to-orange-500"
  },
  {
    title: "Emergency Support Access",
    desc: "Quickly reach out to hotlines, counselors, or emergency services in times of need with one-tap access.",
    icon: "🚨",
    color: "from-red-500 to-pink-500"
  },
  {
    title: "Smart Reminder & Notification System",
    desc: "Stay consistent with intelligent reminders and notifications tailored to your schedule and preferences.",
    icon: "⏰",
    color: "from-cyan-500 to-blue-500"
  },
];

const Features = () => (
  <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen py-12 relative overflow-hidden">
    {/* Animated Background Elements */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating Geometric Shapes */}
      <div className="absolute top-20 left-10 w-8 h-8 bg-blue-200 rounded-full opacity-60 animate-bounce"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-purple-200 rounded-full opacity-50 animate-bounce animation-delay-1000"></div>
      <div className="absolute top-60 left-1/4 w-4 h-4 bg-pink-200 rounded-full opacity-70 animate-bounce animation-delay-2000"></div>
      <div className="absolute top-80 right-1/3 w-10 h-10 bg-indigo-200 rounded-full opacity-40 animate-bounce animation-delay-3000"></div>
      <div className="absolute top-1/3 left-1/2 w-5 h-5 bg-cyan-200 rounded-full opacity-60 animate-bounce animation-delay-1500"></div>
      <div className="absolute top-2/3 right-1/4 w-7 h-7 bg-yellow-200 rounded-full opacity-50 animate-bounce animation-delay-2500"></div>
      
      {/* Animated Clouds */}
      <div className="absolute top-32 left-0 w-32 h-16 bg-white opacity-20 rounded-full animate-cloud-slow">
        <div className="absolute top-4 left-4 w-8 h-8 bg-white rounded-full"></div>
        <div className="absolute top-2 left-8 w-12 h-12 bg-white rounded-full"></div>
        <div className="absolute top-6 left-16 w-10 h-10 bg-white rounded-full"></div>
      </div>
      
      <div className="absolute top-60 right-0 w-40 h-20 bg-white opacity-15 rounded-full animate-cloud-medium">
        <div className="absolute top-6 left-6 w-10 h-10 bg-white rounded-full"></div>
        <div className="absolute top-3 left-12 w-16 h-16 bg-white rounded-full"></div>
        <div className="absolute top-8 left-24 w-12 h-12 bg-white rounded-full"></div>
      </div>
      
      <div className="absolute top-1/2 left-1/4 w-36 h-18 bg-white opacity-25 rounded-full animate-cloud-fast">
        <div className="absolute top-4 left-4 w-10 h-10 bg-white rounded-full"></div>
        <div className="absolute top-2 left-10 w-14 h-14 bg-white rounded-full"></div>
        <div className="absolute top-6 left-20 w-8 h-8 bg-white rounded-full"></div>
      </div>
    </div>

    <div className="relative max-w-6xl mx-auto px-4 z-10">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-6">
          Powerful Features for Your Mental Wellness
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover comprehensive tools designed to support your mental health journey with advanced tracking, insights, and community support.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div key={i} className="group relative">
            {/* Feature Card */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 h-full">
              {/* Icon Container */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${f.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <span className="text-3xl">{f.icon}</span>
              </div>
              
              {/* Content */}
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {f.title}
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {f.desc}
                </p>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-60"></div>
              <div className="absolute bottom-4 left-4 w-1 h-1 bg-gradient-to-r from-pink-400 to-red-400 rounded-full opacity-40"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA Section */}
      <div className="text-center mt-16">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Ready to Start Your Mental Wellness Journey?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join thousands of users who are already tracking their mental health and improving their well-being with MindSpace.
          </p>
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg">
            Start Tracking Now
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default Features; 