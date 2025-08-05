import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const EmergencyHelp = () => {
  const { user } = useAuth();
  const [selectedCoach, setSelectedCoach] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);

  // Mindset coaches data
  const coaches = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialization: "Anxiety & Depression",
      experience: "15+ years",
      education: "Ph.D. Clinical Psychology, Stanford University",
      certifications: ["Licensed Clinical Psychologist", "CBT Specialist", "Mindfulness Practitioner"],
      availability: "Mon-Fri: 9 AM - 6 PM",
      languages: ["English", "Spanish"],
      rating: 4.9,
      reviews: 127,
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face",
      bio: "Dr. Johnson specializes in helping individuals overcome anxiety and depression through evidence-based therapies. She combines cognitive behavioral therapy with mindfulness techniques to provide comprehensive mental health support.",
      hourlyRate: "$150"
    },
    {
      id: 2,
      name: "Michael Chen",
      specialization: "Stress Management & Life Coaching",
      experience: "12+ years",
      education: "M.A. Counseling Psychology, UCLA",
      certifications: ["Licensed Professional Counselor", "Life Coach", "Stress Management Specialist"],
      availability: "Mon-Sat: 8 AM - 8 PM",
      languages: ["English", "Mandarin"],
      rating: 4.8,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      bio: "Michael is a certified life coach who helps clients manage stress, improve work-life balance, and achieve personal goals. His approach focuses on practical strategies and sustainable lifestyle changes.",
      hourlyRate: "$120"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialization: "Trauma & PTSD",
      experience: "18+ years",
      education: "Ph.D. Clinical Psychology, Harvard University",
      certifications: ["Licensed Clinical Psychologist", "EMDR Certified", "Trauma Specialist"],
      availability: "Mon-Fri: 10 AM - 7 PM",
      languages: ["English", "Portuguese"],
      rating: 4.9,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1594824475545-9d0c7c9b8b8b?w=150&h=150&fit=crop&crop=face",
      bio: "Dr. Rodriguez is a trauma specialist with extensive experience in treating PTSD and complex trauma. She uses evidence-based approaches including EMDR and trauma-focused cognitive behavioral therapy.",
      hourlyRate: "$180"
    },
    {
      id: 4,
      name: "Lisa Thompson",
      specialization: "Relationship & Family Therapy",
      experience: "10+ years",
      education: "M.S. Marriage and Family Therapy, Pepperdine University",
      certifications: ["Licensed Marriage and Family Therapist", "Gottman Method Certified"],
      availability: "Mon-Sat: 9 AM - 7 PM",
      languages: ["English"],
      rating: 4.7,
      reviews: 94,
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face",
      bio: "Lisa specializes in relationship counseling and family therapy. She helps couples and families improve communication, resolve conflicts, and build stronger, healthier relationships.",
      hourlyRate: "$130"
    }
  ];

  // Crisis hotlines
  const crisisHotlines = [
    {
      name: "National Suicide Prevention Lifeline",
      number: "988",
      description: "24/7 support for anyone in suicidal crisis or emotional distress",
      available: "24/7"
    },
    {
      name: "Crisis Text Line",
      number: "Text HOME to 741741",
      description: "Free, 24/7 crisis counseling via text message",
      available: "24/7"
    },
    {
      name: "SAMHSA's National Helpline",
      number: "1-800-662-HELP (4357)",
      description: "Treatment referral and information service for individuals facing mental health or substance use disorders",
      available: "24/7"
    },
    {
      name: "Veterans Crisis Line",
      number: "1-800-273-8255",
      description: "Confidential support for veterans and their families",
      available: "24/7"
    }
  ];

  const handleContactCoach = (coach) => {
    setSelectedCoach(coach);
    setShowContactModal(true);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Emergency Header */}
        <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-lg shadow-sm p-6 mb-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Emergency Mental Health Support</h1>
              <p className="text-red-100">If you're in crisis, help is available 24/7. You're not alone.</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">988</div>
              <div className="text-sm text-red-100">Suicide & Crisis Lifeline</div>
            </div>
          </div>
        </div>

        {/* Crisis Hotlines */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Crisis Hotlines</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {crisisHotlines.map((hotline, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-800">{hotline.name}</h3>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                    {hotline.available}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{hotline.description}</p>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-blue-600">{hotline.number}</span>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    Call Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mindset Coaches */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Certified Mindset Coaches</h2>
          <p className="text-gray-600 mb-6">Connect with licensed mental health professionals for immediate support and guidance.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coaches.map((coach) => (
              <div key={coach.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start space-x-4 mb-4">
                  <img 
                    src={coach.image} 
                    alt={coach.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800">{coach.name}</h3>
                    <p className="text-blue-600 font-medium">{coach.specialization}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex items-center">
                        <span className="text-yellow-400">★</span>
                        <span className="text-sm text-gray-600 ml-1">{coach.rating}</span>
                      </div>
                      <span className="text-sm text-gray-500">({coach.reviews} reviews)</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{coach.bio}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                    </svg>
                    <span>{coach.experience} experience</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{coach.availability}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span>{coach.languages.join(', ')}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-800">{coach.hourlyRate}/hour</span>
                  <button
                    onClick={() => handleContactCoach(coach)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Contact Coach
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Self-Help Resources */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Immediate Self-Help Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Breathing Exercise</h3>
              <p className="text-gray-600 text-sm mb-3">4-7-8 breathing technique to calm your nervous system</p>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Start Exercise →
              </button>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Grounding Techniques</h3>
              <p className="text-gray-600 text-sm mb-3">5-4-3-2-1 sensory grounding exercise</p>
              <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                Learn More →
              </button>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Crisis Safety Plan</h3>
              <p className="text-gray-600 text-sm mb-3">Create a personalized safety plan for crisis moments</p>
              <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                Create Plan →
              </button>
            </div>
          </div>
        </div>

        {/* Contact Coach Modal */}
        {showContactModal && selectedCoach && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-800">Contact {selectedCoach.name}</h2>
                  <button
                    onClick={() => setShowContactModal(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Briefly describe what you'd like to discuss..."
                    />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => setShowContactModal(false)}
                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Send Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmergencyHelp; 