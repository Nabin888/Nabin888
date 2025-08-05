import React from "react";

const articles = [
  {
    title: "Remembering and celebrating eMoods' founder, Jon Stavis",
    summary: "A tribute to the visionary behind eMoods and his impact on the mental health community.",
    date: "2022-11-16",
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
    category: "Culture",
    link: "#"
  },
  {
    title: "Be Kind to Your Future Self: Cut Out Minor Annoyance",
    summary: "Practical advice on reducing daily stressors for a happier, healthier you.",
    date: "2022-08-31",
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80",
    category: "Wellness",
    link: "#"
  },
  {
    title: "What My Baby Taught Me About Failure - We're All Humans in Training",
    summary: "Personal reflections on growth, learning, and embracing imperfection.",
    date: "2022-04-05",
    image: "https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=400&q=80",
    category: "Mental Health",
    link: "#"
  },
  {
    title: "7 Ways to Inspire Creativity",
    summary: "Unlock your creative potential with these science-backed tips.",
    date: "2021-09-28",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    category: "Wellness",
    link: "#"
  },
  {
    title: "How the Gig Economy Benefits People With Mental Health Concerns",
    summary: "Exploring the positive impact of flexible work on mental wellness.",
    date: "2021-08-23",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=400&q=80",
    category: "Culture",
    link: "#"
  },
  {
    title: "The Science Behind Mindfulness and Mental Health",
    summary: "Discover how mindfulness practices can transform your mental well-being and reduce stress.",
    date: "2021-07-15",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80",
    category: "Mental Health",
    link: "#"
  },
  {
    title: "Building Resilience: Strategies for Tough Times",
    summary: "Learn practical techniques to build mental resilience and navigate life's challenges.",
    date: "2021-06-20",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=400&q=80",
    category: "Wellness",
    link: "#"
  },
  {
    title: "Digital Detox: Reconnecting with Yourself",
    summary: "How taking breaks from technology can improve your mental health and relationships.",
    date: "2021-05-12",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=80",
    category: "Wellness",
    link: "#"
  }
];

const Blog = () => (
  <div className="bg-white min-h-screen py-12">
    <div className="max-w-7xl mx-auto px-4">
      {/* Main Blog List - Full Width */}
      <div className="w-full">
        <h1 className="text-4xl font-bold text-blue-700 mb-8 text-center">Blog</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((a, i) => (
            <div key={i} className="bg-blue-50 rounded-lg shadow-lg p-0 overflow-hidden flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
              <img src={a.image} alt={a.title} className="w-full h-48 object-cover" />
              <div className="p-6 flex flex-col flex-1">
                <div className="text-xs text-blue-500 mb-1 uppercase tracking-wide font-semibold">{a.category}</div>
                <div className="text-sm text-gray-500 mb-2">{a.date}</div>
                <h2 className="text-xl font-semibold text-blue-800 mb-3 line-clamp-2">{a.title}</h2>
                <p className="text-gray-700 flex-1 mb-4">{a.summary}</p>
                <a href={a.link} className="inline-block text-blue-600 font-bold hover:text-blue-800 transition-colors duration-200">
                  Read More &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Blog; 