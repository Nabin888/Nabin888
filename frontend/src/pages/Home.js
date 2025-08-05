import React from "react";

// Testimonial data with random male images from Unsplash
const testimonials = [
  {
    name: "Nabin Shahi Thakuri",
    text: "Mindspace has helped me track my moods and understand my mental health better. The journal prompts are a lifesaver!",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5
  },
  {
    name: "Shikhar Bdr Chand",
    text: "The analytics and reminders keep me consistent. I love the supportive community!",
    img: "https://randomuser.me/api/portraits/men/45.jpg",
    rating: 5
  },
  {
    name: "Dipak Thapa",
    text: "The sleep tracking feature has completely changed my routine. I finally understand my sleep patterns and feel so much better!",
    img: "https://randomuser.me/api/portraits/men/65.jpg",
    rating: 5
  },
];

const benefits = [
  { 
    icon: (
      <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M9 19H7c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2zm6 0h-2c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2z"/>
      </svg>
    ), 
    text: "Track your mood and stress daily" 
  },
  { 
    icon: (
      <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
    ), 
    text: "Mental stress tracking with detailed insights" 
  },
  { 
    icon: (
      <svg className="w-8 h-8 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
    ), 
    text: "Last night slept hours tracking" 
  },
  { 
    icon: (
      <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
      </svg>
    ), 
    text: "Personal journal with prompts" 
  },
  { 
    icon: (
      <svg className="w-8 h-8 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
    ), 
    text: "Access mental health resources" 
  },
  { 
    icon: (
      <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 8H16c-.8 0-1.54.37-2.01 1l-3.99 5.33V20h-2v-6h-2v6H4v-6H2v6H0v-8c0-.55.45-1 1-1h3l3.99-5.33C8.46 8.37 9.2 8 10 8h2.54c.61 0 1.17.37 1.4.94L16.5 16H20z"/>
      </svg>
    ), 
    text: "Anonymous peer support forum" 
  },
  { 
    icon: (
      <svg className="w-8 h-8 text-red-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ), 
    text: "Emergency support access" 
  },
  { 
    icon: (
      <svg className="w-8 h-8 text-teal-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
      </svg>
    ), 
    text: "Reminders & notifications" 
  },
];

const features = [
  {
    icon: (
      <svg className="w-12 h-12 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
      </svg>
    ),
    title: "Mood Tracking",
    desc: "Select your mood and stress level daily. Visualize trends over time.",
  },
  {
    icon: (
      <svg className="w-12 h-12 text-green-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
      </svg>
    ),
    title: "Personal Journal",
    desc: "Write about your day with optional prompts. Keep your thoughts private and secure.",
  },
  {
    icon: (
      <svg className="w-12 h-12 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ),
    title: "Resource Center",
    desc: "Access articles, videos, and exercises tailored to your needs.",
  },
];

const StarRating = ({ rating }) => (
  <div className="flex justify-center mb-2">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const Home = () => (
  <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden min-h-screen">
    {/* Animated Background Elements */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-float-slow"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-indigo-200 rounded-full opacity-30 animate-float-medium"></div>
      <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-purple-200 rounded-full opacity-25 animate-float-fast"></div>
      <div className="absolute top-1/2 right-1/3 w-12 h-12 bg-pink-200 rounded-full opacity-20 animate-float-slow"></div>
      
      {/* Moving Clouds */}
      <div className="cloud-bg">
        <svg className="absolute left-0 top-10 animate-cloud-slow opacity-60" width="120" height="60" viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="30" rx="60" ry="30" fill="#e0e7ef" />
        </svg>
        <svg className="absolute right-10 top-24 animate-cloud-medium opacity-50" width="90" height="40" viewBox="0 0 90 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="45" cy="20" rx="45" ry="20" fill="#d1e3fa" />
        </svg>
        <svg className="absolute left-1/2 top-40 animate-cloud-fast opacity-40" width="70" height="30" viewBox="0 0 70 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="35" cy="15" rx="35" ry="15" fill="#cbeafe" />
        </svg>
        <svg className="absolute right-1/4 bottom-20 animate-cloud-slow opacity-30" width="100" height="50" viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="25" rx="50" ry="25" fill="#e8f4fd" />
        </svg>
      </div>
    </div>

    {/* Main Content */}
    <div className="relative z-10">
      {/* Hero Banner */}
      <section className="relative py-24 bg-cover bg-center bg-no-repeat text-white" style={{
        backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.8), rgba(124, 58, 237, 0.8)), url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&h=1080&q=80')`
      }}>
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
            Mindspace: Mental Health Tracker & Support System
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-8 leading-relaxed">
            Track your mood, stress levels, and sleep patterns. Journal your thoughts and connect with a supportive community. 
            Mindspace empowers you to take charge of your mental wellness, every day.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Start Your Journey
          </button>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Key Benefits
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <div key={i} className="group bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-white/20">
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">{b.icon}</div>
              <p className="text-gray-700 font-medium leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Previews */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Feature Previews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="group bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 flex flex-col items-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-white/20">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">{f.icon}</div>
                <h3 className="font-bold text-xl mb-4 text-blue-800 text-center">{f.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Testimonial
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="group bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 flex flex-col items-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-white/20">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <img
                  src={t.img}
                  alt={t.name}
                  className="relative w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                />
              </div>
              <StarRating rating={t.rating} />
              <p className="italic text-gray-700 mb-4 text-center leading-relaxed">"{t.text}"</p>
              <div className="font-semibold text-blue-600 text-lg">- {t.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Mental Health?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who have already improved their mental wellness with Mindspace.
          </p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Get Started Today
          </button>
        </div>
      </section>
    </div>

    <style jsx>{`
      @keyframes float-slow {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-20px) rotate(180deg); }
      }
      @keyframes float-medium {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-15px) rotate(-180deg); }
      }
      @keyframes float-fast {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-25px) rotate(360deg); }
      }
      @keyframes cloud-slow {
        0% { transform: translateX(-100px); }
        100% { transform: translateX(calc(100vw + 100px)); }
      }
      @keyframes cloud-medium {
        0% { transform: translateX(-100px); }
        100% { transform: translateX(calc(100vw + 100px)); }
      }
      @keyframes cloud-fast {
        0% { transform: translateX(-100px); }
        100% { transform: translateX(calc(100vw + 100px)); }
      }
      .animate-float-slow {
        animation: float-slow 6s ease-in-out infinite;
      }
      .animate-float-medium {
        animation: float-medium 4s ease-in-out infinite;
      }
      .animate-float-fast {
        animation: float-fast 8s ease-in-out infinite;
      }
      .animate-cloud-slow {
        animation: cloud-slow 20s linear infinite;
      }
      .animate-cloud-medium {
        animation: cloud-medium 15s linear infinite;
      }
      .animate-cloud-fast {
        animation: cloud-fast 25s linear infinite;
      }
    `}</style>
  </div>
);

export default Home; 