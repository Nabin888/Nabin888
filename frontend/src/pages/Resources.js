import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Resources = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('all');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newResource, setNewResource] = useState({
    title: '',
    content: '',
    category: 'article',
    tags: '',
    author: '',
    description: ''
  });

  // Resource categories
  const categories = [
    { id: 'all', name: 'All Resources', count: 156 },
    { id: 'article', name: 'Articles', count: 89 },
    { id: 'blog', name: 'Blog Posts', count: 45 },
    { id: 'video', name: 'Videos', count: 12 },
    { id: 'exercise', name: 'Exercises', count: 8 },
    { id: 'meditation', name: 'Meditation', count: 2 }
  ];

  // Mock resources data
  const resources = [
    {
      id: 1,
      title: "Understanding Anxiety: A Complete Guide",
      type: "article",
      author: "Dr. Sarah Johnson",
      description: "A comprehensive guide to understanding anxiety, its causes, symptoms, and effective coping strategies.",
      content: "Anxiety is a natural response to stress, but when it becomes overwhelming, it can significantly impact our daily lives...",
      tags: ["anxiety", "mental health", "coping strategies"],
      readTime: "8 min read",
      views: 1247,
      likes: 89,
      date: "2024-01-15",
      featured: true
    },
    {
      id: 2,
      title: "5 Breathing Techniques for Instant Calm",
      type: "exercise",
      author: "Mindfulness Coach",
      description: "Learn five powerful breathing techniques that can help you find calm in any stressful situation.",
      content: "Breathing is one of the most powerful tools we have for managing stress and anxiety...",
      tags: ["breathing", "stress relief", "mindfulness"],
      readTime: "5 min read",
      views: 892,
      likes: 67,
      date: "2024-01-12",
      featured: false
    },
    {
      id: 3,
      title: "My Journey with Depression: A Personal Story",
      type: "blog",
      author: "Anonymous",
      description: "A personal account of living with depression and the path to recovery and healing.",
      content: "Depression is often misunderstood. It's not just feeling sad - it's a complex mental health condition...",
      tags: ["depression", "personal story", "recovery"],
      readTime: "12 min read",
      views: 2156,
      likes: 156,
      date: "2024-01-10",
      featured: true
    },
    {
      id: 4,
      title: "Building Healthy Relationships",
      type: "article",
      author: "Lisa Thompson",
      description: "Essential tips for building and maintaining healthy relationships in your life.",
      content: "Healthy relationships are fundamental to our mental well-being. They provide support, love, and connection...",
      tags: ["relationships", "communication", "wellness"],
      readTime: "10 min read",
      views: 987,
      likes: 73,
      date: "2024-01-08",
      featured: false
    },
    {
      id: 5,
      title: "Guided Meditation for Sleep",
      type: "meditation",
      author: "Meditation Expert",
      description: "A 15-minute guided meditation designed to help you fall asleep faster and sleep more soundly.",
      content: "Sleep is crucial for our mental health. This guided meditation will help you relax...",
      tags: ["sleep", "meditation", "relaxation"],
      readTime: "15 min",
      views: 654,
      likes: 45,
      date: "2024-01-05",
      featured: false
    },
    {
      id: 6,
      title: "Managing Work Stress: Practical Strategies",
      type: "article",
      author: "Career Counselor",
      description: "Effective strategies for managing stress in the workplace and maintaining work-life balance.",
      content: "Work stress is a common challenge in today's fast-paced world. Here are practical strategies...",
      tags: ["work stress", "work-life balance", "productivity"],
      readTime: "9 min read",
      views: 1432,
      likes: 98,
      date: "2024-01-03",
      featured: true
    }
  ];

  const handleUploadResource = (e) => {
    e.preventDefault();
    // Here you would typically send the resource to your backend
    console.log('New resource:', newResource);
    setShowUploadModal(false);
    setNewResource({ title: '', content: '', category: 'article', tags: '', author: '', description: '' });
  };

  const filteredResources = resources.filter(resource => {
    const matchesCategory = activeTab === 'all' || resource.type === activeTab;
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getTypeIcon = (type) => {
    switch (type) {
      case 'article':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        );
      case 'blog':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
        );
      case 'video':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        );
      case 'exercise':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        );
      case 'meditation':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        );
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Mental Health Resources</h1>
              <p className="text-gray-600 mt-1">Discover articles, blogs, exercises, and tools for your mental wellness journey</p>
            </div>
            <button
              onClick={() => setShowUploadModal(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Upload Resource
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search resources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            <div className="flex space-x-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveTab(category.id)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    activeTab === category.id
                      ? 'bg-green-100 text-green-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Resources */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Featured Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.filter(r => r.featured).map(resource => (
              <div key={resource.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-green-100 rounded-lg text-green-600">
                        {getTypeIcon(resource.type)}
                      </div>
                      <span className="text-sm text-gray-500 capitalize">{resource.type}</span>
                    </div>
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Featured</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{resource.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{resource.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <span>By {resource.author}</span>
                    <span>{resource.readTime}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>{resource.views} views</span>
                      <span>{resource.likes} likes</span>
                    </div>
                    <button className="text-green-600 hover:text-green-700 font-medium">
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Resources */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">All Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map(resource => (
              <div key={resource.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-green-100 rounded-lg text-green-600">
                        {getTypeIcon(resource.type)}
                      </div>
                      <span className="text-sm text-gray-500 capitalize">{resource.type}</span>
                    </div>
                    <span className="text-xs text-gray-500">{new Date(resource.date).toLocaleDateString()}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{resource.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{resource.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {resource.tags.map(tag => (
                      <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>{resource.views} views</span>
                      <span>{resource.likes} likes</span>
                    </div>
                    <button className="text-green-600 hover:text-green-700 font-medium">
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upload Resource Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-800">Upload New Resource</h2>
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <form onSubmit={handleUploadResource}>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Title
                      </label>
                      <input
                        type="text"
                        value={newResource.title}
                        onChange={(e) => setNewResource({...newResource, title: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Enter resource title"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                      </label>
                      <select
                        value={newResource.category}
                        onChange={(e) => setNewResource({...newResource, category: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        {categories.filter(c => c.id !== 'all').map(category => (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Author
                      </label>
                      <input
                        type="text"
                        value={newResource.author}
                        onChange={(e) => setNewResource({...newResource, author: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Enter author name"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description
                      </label>
                      <textarea
                        value={newResource.description}
                        onChange={(e) => setNewResource({...newResource, description: e.target.value})}
                        rows={3}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Brief description of the resource"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Content
                      </label>
                      <textarea
                        value={newResource.content}
                        onChange={(e) => setNewResource({...newResource, content: e.target.value})}
                        rows={8}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Enter the full content of your resource..."
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tags (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={newResource.tags}
                        onChange={(e) => setNewResource({...newResource, tags: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="anxiety, stress, coping, mental health"
                      />
                    </div>
                  </div>
                  
                  <div className="flex justify-end space-x-3 mt-6">
                    <button
                      type="button"
                      onClick={() => setShowUploadModal(false)}
                      className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Upload Resource
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Resources; 