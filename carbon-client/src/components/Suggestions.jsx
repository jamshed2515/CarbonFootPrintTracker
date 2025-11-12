import { useState, useEffect } from 'react';

const Suggestions = ({ token }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSuggestions();
  }, []);

  const fetchSuggestions = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/suggestions', {
        headers: {
          'Authorization': token ? `Bearer ${token}` : undefined
        }
      });

      if (response.ok) {
        const data = await response.json();
        setSuggestions(data);
      } else {
        setError('Failed to fetch suggestions');
      }
    } catch (error) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const generalSuggestions = [
    {
      category: 'Transport',
      icon: '🚗',
      suggestions: [
        'Walk or cycle for trips under 2km',
        'Use public transportation when possible',
        'Carpool with colleagues or friends',
        'Consider electric or hybrid vehicles',
        'Plan your routes to minimize distance'
      ]
    },
    {
      category: 'Energy',
      icon: '⚡',
      suggestions: [
        'Switch to LED light bulbs',
        'Unplug electronics when not in use',
        'Use energy-efficient appliances',
        'Adjust thermostat settings',
        'Install solar panels if possible'
      ]
    },
    {
      category: 'Food',
      icon: '🍽️',
      suggestions: [
        'Try meatless Mondays',
        'Buy local and seasonal produce',
        'Reduce food waste by planning meals',
        'Choose organic when possible',
        'Grow your own vegetables'
      ]
    },
    {
      category: 'Lifestyle',
      icon: '🌱',
      suggestions: [
        'Use reusable water bottles and bags',
        'Recycle and compost waste',
        'Buy second-hand items',
        'Support eco-friendly businesses',
        'Educate others about sustainability'
      ]
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">💡 Personalized Suggestions</h1>
          <p className="text-gray-600">Based on your carbon footprint, here are ways to reduce your environmental impact</p>
        </div>

        {/* Personalized Suggestions */}
        {suggestions.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">🎯 Recommendations for You</h2>
            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <span className="text-blue-600 text-lg">💡</span>
                    <p className="text-blue-900">{suggestion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* General Suggestions by Category */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900">🌍 General Sustainability Tips</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {generalSuggestions.map((category) => (
              <div key={category.category} className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="text-lg font-semibold text-gray-900">{category.category}</h3>
                </div>
                
                <ul className="space-y-2">
                  {category.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span className="text-gray-700 text-sm">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Calculator */}
        <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">📊 Impact Calculator</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">🚗 Transport Impact</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• 5km car trip = 1kg CO₂</li>
                <li>• 5km bike trip = 0kg CO₂</li>
                <li>• Public transport = 0.1kg CO₂</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">⚡ Energy Impact</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• 1kWh electricity = 0.5kg CO₂</li>
                <li>• LED bulb saves 80% energy</li>
                <li>• Solar panel = 0kg CO₂</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">🍽️ Food Impact</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Meat meal = 2.5kg CO₂</li>
                <li>• Vegetarian meal = 0.5kg CO₂</li>
                <li>• Local produce = 50% less CO₂</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 bg-green-600 rounded-lg p-6 text-center">
          <h3 className="text-xl font-semibold text-white mb-2">Ready to Make a Difference?</h3>
          <p className="text-green-100 mb-4">
            Start implementing these suggestions today and track your progress!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-green-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
              📱 Set Reminders
            </button>
            <button className="bg-green-700 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-800 transition-colors">
              📊 Track Progress
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Suggestions;
