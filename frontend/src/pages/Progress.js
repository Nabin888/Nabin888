import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Progress = () => {
  const { user } = useAuth();
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');
  const [selectedMetric, setSelectedMetric] = useState('mood');

  // Mock progress data
  const progressData = {
    week: {
      mood: [7, 6, 8, 7, 9, 8, 7],
      sleep: [7.5, 6, 8, 7, 8.5, 7, 8],
      stress: [3, 4, 2, 3, 2, 3, 2],
      energy: [6, 5, 7, 6, 8, 7, 6],
      anxiety: [4, 5, 3, 4, 2, 3, 4]
    },
    month: {
      mood: [6, 7, 8, 7, 6, 8, 7, 9, 8, 7, 6, 8, 7, 9, 8, 7, 6, 8, 7, 9, 8, 7, 6, 8, 7, 9, 8, 7, 6, 8],
      sleep: [7, 6.5, 8, 7.5, 6, 8, 7, 8.5, 7, 6.5, 8, 7, 8.5, 7, 6.5, 8, 7, 8.5, 7, 6.5, 8, 7, 8.5, 7, 6.5, 8, 7, 8.5, 7, 6.5],
      stress: [4, 3, 2, 3, 4, 2, 3, 2, 3, 4, 2, 3, 2, 3, 4, 2, 3, 2, 3, 4, 2, 3, 2, 3, 4, 2, 3, 2, 3, 4],
      energy: [5, 6, 7, 6, 5, 7, 6, 8, 7, 6, 7, 6, 8, 7, 6, 7, 6, 8, 7, 6, 7, 6, 8, 7, 6, 7, 6, 8, 7, 6],
      anxiety: [5, 4, 3, 4, 5, 3, 4, 2, 3, 4, 3, 4, 2, 3, 4, 3, 4, 2, 3, 4, 3, 4, 2, 3, 4, 3, 4, 2, 3, 4]
    }
  };

  // Progress records
  const progressRecords = [
    {
      id: 1,
      date: "2024-01-15",
      mood: 8,
      sleep: 7.5,
      stress: 2,
      energy: 7,
      anxiety: 3,
      journal: "Feeling much better today. Had a good conversation with my friend and went for a walk. The fresh air really helped clear my mind.",
      activities: ["walking", "social interaction", "outdoor time"]
    },
    {
      id: 2,
      date: "2024-01-14",
      mood: 6,
      sleep: 6,
      stress: 4,
      energy: 5,
      anxiety: 5,
      journal: "Had a stressful day at work. Feeling overwhelmed but trying to stay positive. Need to practice more self-care.",
      activities: ["work", "meditation"]
    },
    {
      id: 3,
      date: "2024-01-13",
      mood: 7,
      sleep: 8,
      stress: 3,
      energy: 6,
      anxiety: 4,
      journal: "Good day overall. Spent time with family and did some reading. Feeling more balanced.",
      activities: ["family time", "reading", "rest"]
    },
    {
      id: 4,
      date: "2024-01-12",
      mood: 9,
      sleep: 8.5,
      stress: 2,
      energy: 8,
      anxiety: 2,
      journal: "Excellent day! Completed a big project and felt very accomplished. Celebrated with friends.",
      activities: ["work", "social interaction", "celebration"]
    },
    {
      id: 5,
      date: "2024-01-11",
      mood: 5,
      sleep: 5.5,
      stress: 5,
      energy: 4,
      anxiety: 6,
      journal: "Struggling with anxiety today. Everything feels overwhelming. Need to take it one step at a time.",
      activities: ["rest", "breathing exercises"]
    }
  ];

  const metrics = {
    mood: { label: 'Mood Score', color: 'blue', max: 10 },
    sleep: { label: 'Sleep Hours', color: 'green', max: 12 },
    stress: { label: 'Stress Level', color: 'red', max: 10 },
    energy: { label: 'Energy Level', color: 'yellow', max: 10 },
    anxiety: { label: 'Anxiety Level', color: 'purple', max: 10 }
  };

  const getMetricColor = (metric) => {
    const colors = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      red: 'bg-red-500',
      yellow: 'bg-yellow-500',
      purple: 'bg-purple-500'
    };
    return colors[metrics[metric].color] || 'bg-gray-500';
  };

  const calculateAverage = (data) => {
    return (data.reduce((a, b) => a + b, 0) / data.length).toFixed(1);
  };

  const calculateTrend = (data) => {
    if (data.length < 2) return 'stable';
    const recent = data.slice(-3).reduce((a, b) => a + b, 0) / 3;
    const earlier = data.slice(0, 3).reduce((a, b) => a + b, 0) / 3;
    return recent > earlier ? 'improving' : recent < earlier ? 'declining' : 'stable';
  };

  const currentData = progressData[selectedTimeframe][selectedMetric];
  const average = calculateAverage(currentData);
  const trend = calculateTrend(currentData);

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Your Progress</h1>
              <p className="text-gray-600 mt-1">Track your mental wellness journey and see your improvements over time</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">Day 30</div>
              <div className="text-sm text-gray-500">of tracking</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Timeframe</label>
              <select
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="week">Last Week</option>
                <option value="month">Last Month</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Metric</label>
              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Object.entries(metrics).map(([key, metric]) => (
                  <option key={key} value={key}>{metric.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {Object.entries(metrics).map(([key, metric]) => {
            const data = progressData[selectedTimeframe][key];
            const avg = calculateAverage(data);
            const trend = calculateTrend(data);
            return (
              <div key={key} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-800">{metric.label}</h3>
                  <div className={`w-3 h-3 rounded-full ${getMetricColor(key)}`}></div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{avg}</div>
                <div className="flex items-center text-sm">
                  <span className={`mr-2 ${
                    trend === 'improving' ? 'text-green-600' : 
                    trend === 'declining' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {trend === 'improving' ? '↗' : trend === 'declining' ? '↘' : '→'} {trend}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Chart */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">
              {metrics[selectedMetric].label} - {selectedTimeframe === 'week' ? 'Last 7 Days' : 'Last 30 Days'}
            </h2>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{average}</div>
              <div className="text-sm text-gray-500">Average</div>
            </div>
          </div>
          
          <div className="h-64 flex items-end space-x-2">
            {currentData.map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className={`w-full ${getMetricColor(selectedMetric)} rounded-t`}
                  style={{ 
                    height: `${(value / metrics[selectedMetric].max) * 200}px`,
                    minHeight: '4px'
                  }}
                  title={`Day ${index + 1}: ${value}`}
                ></div>
                <div className="text-xs text-gray-500 mt-2">{index + 1}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Records */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Recent Progress Records</h2>
          <div className="space-y-6">
            {progressRecords.map((record) => (
              <div key={record.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {new Date(record.date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </h3>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className="text-sm text-gray-500">Mood</div>
                      <div className="text-lg font-bold text-blue-600">{record.mood}/10</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-500">Sleep</div>
                      <div className="text-lg font-bold text-green-600">{record.sleep}h</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-500">Stress</div>
                      <div className="text-lg font-bold text-red-600">{record.stress}/10</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-500">Energy</div>
                      <div className="text-lg font-bold text-yellow-600">{record.energy}/10</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-500">Anxiety</div>
                      <div className="text-lg font-bold text-purple-600">{record.anxiety}/10</div>
                    </div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-medium text-gray-800 mb-2">Journal Entry</h4>
                  <p className="text-gray-600">{record.journal}</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">Activities</h4>
                  <div className="flex flex-wrap gap-2">
                    {record.activities.map((activity, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                        {activity}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Progress Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Mood Improvement</h3>
              <p className="text-gray-600 text-sm">Your average mood has improved by 15% over the last month. Keep up the great work!</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Sleep Quality</h3>
              <p className="text-gray-600 text-sm">You're consistently getting 7+ hours of sleep. This is excellent for mental health!</p>
            </div>
            <div className="bg-yellow-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Stress Management</h3>
              <p className="text-gray-600 text-sm">Your stress levels have decreased by 20%. Your coping strategies are working well.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress; 