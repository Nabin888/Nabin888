import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import EntryHistory from "../components/EntryHistory";
import SaveIcon from "../components/SaveIcon";
import HistoryIcon from "../components/HistoryIcon";

const moods = ["😊", "😐", "😢", "😠", "😰", "😴"];
const stressLevels = ["Low", "Medium", "High"];

const Dashboard = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    mood: "😊",
    stress: "Medium",
    sleep: 7,
    focus: 5,
    anxiety: 5,
    journal: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [todayEntry, setTodayEntry] = useState(null);
  const [weeklyData, setWeeklyData] = useState({
    sleep: [6, 7, 8, 5, 7, 6, 8],
    mood: [2, 3, 1, 4, 2, 3, 2],
    stress: [2, 1, 3, 2, 2, 1, 2]
  });

  // Fetch today's entry and weekly data on component mount
  useEffect(() => {
    if (user?.id) {
      fetchTodayEntry();
      fetchWeeklyData();
    }
  }, [user?.id]);

  const fetchTodayEntry = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/daily-tracking/${user.id}/today`);
      if (response.ok) {
        const data = await response.json();
        if (data) {
          setTodayEntry(data);
          // Pre-fill form with today's data
          setForm({
            mood: data.mood_emoji || "😊",
            stress: data.stress_level || "Medium",
            sleep: data.sleep_hours || 7,
            focus: data.focus_rating || 5,
            anxiety: data.anxiety_rating || 5,
            journal: data.journal_text || "",
          });
        }
      }
    } catch (error) {
      console.error('Error fetching today\'s entry:', error);
    }
  };

  const fetchWeeklyData = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/daily-tracking/${user.id}/weekly`);
      if (response.ok) {
        const data = await response.json();
        if (data.length > 0) {
          // Process weekly data for charts
          const sleepData = data.map(entry => entry.sleep_hours || 0);
          const moodData = data.map(entry => entry.mood_rating || 3);
          const stressData = data.map(entry => {
            switch (entry.stress_level) {
              case 'Low': return 1;
              case 'Medium': return 2;
              case 'High': return 3;
              default: return 2;
            }
          });
          
          setWeeklyData({
            sleep: sleepData,
            mood: moodData,
            stress: stressData
          });
        }
      }
    } catch (error) {
      console.error('Error fetching weekly data:', error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    console.log('Submitting entry with user:', user);
    console.log('Form data:', form);
    
    try {
      const entryData = {
        user_id: user.id,
        mood_emoji: form.mood,
        stress_level: form.stress,
        sleep_hours: parseFloat(form.sleep),
        focus_rating: parseInt(form.focus),
        anxiety_rating: parseInt(form.anxiety),
        journal_text: form.journal
      };
      
      console.log('Sending entry data:', entryData);
      
      const response = await fetch('http://localhost:5000/api/daily-tracking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(entryData),
      });

      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        
        // Refresh today's entry and weekly data
        await fetchTodayEntry();
        await fetchWeeklyData();
        
        // Clear form after successful save
        setForm({
          mood: "😊",
          stress: "Medium",
          sleep: 7,
          focus: 5,
          anxiety: 5,
          journal: "",
        });
      } else {
        const errorData = await response.json();
        console.error('Server error:', errorData);
        alert(`Error: ${errorData.error}`);
      }
    } catch (error) {
      console.error('Error saving entry:', error);
      alert('Failed to save entry. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Welcome back, {user?.full_name || user?.email?.split('@')[0] || 'User'}! 👋
              </h1>
              <p className="text-gray-600 mt-1">Track your mental wellness journey and connect with our community</p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowHistory(true)}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <HistoryIcon className="w-5 h-5" />
                <span>View History</span>
              </button>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">Day 7</div>
                <div className="text-sm text-gray-500">of your wellness streak</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Mood Score</p>
                <p className="text-lg font-semibold text-gray-900">7.2/10</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Sleep Hours</p>
                <p className="text-lg font-semibold text-gray-900">7.5 hrs</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Energy Level</p>
                <p className="text-lg font-semibold text-gray-900">6.8/10</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Community</p>
                <p className="text-lg font-semibold text-gray-900">1.2k members</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tracking Form */}
        <form className="bg-white rounded shadow p-6 mb-8" onSubmit={handleSubmit}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Daily Tracking</h2>
            {todayEntry && (
              <div className="flex items-center space-x-2 text-sm text-green-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Today's entry loaded</span>
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block font-medium mb-1">Current Mood</label>
              <select name="mood" value={form.mood} onChange={handleChange} className="w-full border rounded px-3 py-2">
                {moods.map((m, i) => (
                  <option key={i} value={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Stress Level</label>
              <select name="stress" value={form.stress} onChange={handleChange} className="w-full border rounded px-3 py-2">
                {stressLevels.map((s, i) => (
                  <option key={i} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Last Night's Sleep (hours)</label>
              <input type="number" name="sleep" value={form.sleep} onChange={handleChange} min="0" max="24" className="w-full border rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Focus (1-10)</label>
              <input type="number" name="focus" value={form.focus} onChange={handleChange} min="1" max="10" className="w-full border rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Anxiety (1-10)</label>
              <input type="number" name="anxiety" value={form.anxiety} onChange={handleChange} min="1" max="10" className="w-full border rounded px-3 py-2" />
            </div>
          </div>
          <div className="mb-4">
            <label className="block font-medium mb-1">Journal (Prompt: How are you feeling today?)</label>
            <textarea name="journal" value={form.journal} onChange={handleChange} className="w-full border rounded px-3 py-2" rows="3" />
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              type="submit" 
              disabled={loading}
              className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Saving...</span>
                </>
                             ) : (
                 <>
                   <SaveIcon className="w-5 h-5" />
                   <span>Save Entry</span>
                 </>
               )}
            </button>
            {submitted && (
              <div className="flex items-center space-x-2 text-green-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Entry saved successfully!</span>
              </div>
            )}
          </div>
        </form>

        {/* Analytics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded shadow p-4">
            <h3 className="font-semibold mb-2">Sleep Hours (Last 7 Days)</h3>
            <div className="flex items-end h-24 space-x-1">
              {weeklyData.sleep.map((h, i) => (
                <div key={i} className="bg-blue-400 w-6" style={{ height: `${h * 12}px` }} title={`${h} hrs`} />
              ))}
            </div>
            <div className="flex justify-between text-xs mt-2 text-gray-500">
              {weeklyData.sleep.map((_, i) => <span key={i}>D{i+1}</span>)}
            </div>
          </div>
          <div className="bg-white rounded shadow p-4">
            <h3 className="font-semibold mb-2">Mood Swings (1=bad, 4=good)</h3>
            <div className="flex items-end h-24 space-x-1">
              {weeklyData.mood.map((m, i) => (
                <div key={i} className="bg-yellow-400 w-6" style={{ height: `${m * 18}px` }} title={`Mood: ${m}`} />
              ))}
            </div>
            <div className="flex justify-between text-xs mt-2 text-gray-500">
              {weeklyData.mood.map((_, i) => <span key={i}>D{i+1}</span>)}
            </div>
          </div>
          <div className="bg-white rounded shadow p-4">
            <h3 className="font-semibold mb-2">Stress Levels (1=low, 3=high)</h3>
            <div className="flex items-end h-24 space-x-1">
              {weeklyData.stress.map((s, i) => (
                <div key={i} className="bg-red-400 w-6" style={{ height: `${s * 24}px` }} title={`Stress: ${s}`} />
              ))}
            </div>
            <div className="flex justify-between text-xs mt-2 text-gray-500">
              {weeklyData.stress.map((_, i) => <span key={i}>D{i+1}</span>)}
            </div>
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Link to="/forum" className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-sm p-6 text-white hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2">Peer Support Forum</h3>
            <p className="text-blue-100 mb-4">Connect with others, share experiences, and find support in our anonymous community</p>
            <div className="flex items-center text-blue-100">
              <span className="text-sm">Join 1.2k+ members</span>
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          <Link to="/emergency-help" className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-sm p-6 text-white hover:from-red-600 hover:to-red-700 transition-all transform hover:scale-105">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2">Emergency Help</h3>
            <p className="text-red-100 mb-4">Get immediate support from certified mental health professionals</p>
            <div className="flex items-center text-red-100">
              <span className="text-sm">24/7 Available</span>
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          <Link to="/resources" className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-sm p-6 text-white hover:from-green-600 hover:to-green-700 transition-all transform hover:scale-105">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2">Resources</h3>
            <p className="text-green-100 mb-4">Access articles, videos, and exercises for mental wellness</p>
            <div className="flex items-center text-green-100">
              <span className="text-sm">50+ resources</span>
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          <Link to="/progress" className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-sm p-6 text-white hover:from-purple-600 hover:to-purple-700 transition-all transform hover:scale-105">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2">Progress</h3>
            <p className="text-purple-100 mb-4">Track your mental health journey with detailed analytics</p>
            <div className="flex items-center text-purple-100">
              <span className="text-sm">View insights</span>
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        </div>
      </div>

      {/* Entry History Modal */}
      <EntryHistory isOpen={showHistory} onClose={() => setShowHistory(false)} />
    </div>
  );
};

export default Dashboard; 