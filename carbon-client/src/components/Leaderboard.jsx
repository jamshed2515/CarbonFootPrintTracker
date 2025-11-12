import { useState, useEffect } from 'react';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/leaderboard');
      
      if (response.ok) {
        const data = await response.json();
        setLeaderboard(data);
      } else {
        setError('Failed to fetch leaderboard');
      }
    } catch (error) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const getMedal = (position) => {
    switch (position) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `#${position}`;
    }
  };

  const getCarbonLevel = (total) => {
    if (total < 10) return { level: 'Excellent', color: 'text-green-600', bg: 'bg-green-100' };
    if (total < 25) return { level: 'Good', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (total < 50) return { level: 'Fair', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { level: 'High', color: 'text-red-600', bg: 'bg-red-100' };
  };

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
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🏆 Carbon Footprint Leaderboard</h1>
          <p className="text-gray-600">Users with the lowest environmental impact</p>
        </div>

        {leaderboard.length > 0 ? (
          <div className="space-y-4">
            {leaderboard.map((user, index) => {
              const position = index + 1;
              const carbonLevel = getCarbonLevel(user.total);
              
              return (
                <div
                  key={index}
                  className={`flex items-center justify-between p-6 rounded-lg border-2 transition-all hover:shadow-md ${
                    position === 1 ? 'border-yellow-400 bg-yellow-50' :
                    position === 2 ? 'border-gray-300 bg-gray-50' :
                    position === 3 ? 'border-orange-300 bg-orange-50' :
                    'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`text-2xl font-bold ${
                      position === 1 ? 'text-yellow-600' :
                      position === 2 ? 'text-gray-600' :
                      position === 3 ? 'text-orange-600' :
                      'text-gray-500'
                    }`}>
                      {getMedal(position)}
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-lg">
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">{user.name}</h3>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${carbonLevel.bg} ${carbonLevel.color}`}>
                            {carbonLevel.level}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">
                      {user.total.toFixed(2)} kg CO₂
                    </div>
                    <div className="text-sm text-gray-600">Total Footprint</div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌱</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Data Yet</h3>
            <p className="text-gray-600">Start tracking activities to see the leaderboard!</p>
          </div>
        )}

        {/* Legend */}
        <div className="mt-8 bg-gray-50 rounded-lg p-6">
          <h3 className="font-medium text-gray-900 mb-4">📊 Impact Levels</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-100 rounded"></div>
              <span className="text-sm text-gray-700">Excellent: &lt;10 kg</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-100 rounded"></div>
              <span className="text-sm text-gray-700">Good: 10-25 kg</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-100 rounded"></div>
              <span className="text-sm text-gray-700">Fair: 25-50 kg</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-100 rounded"></div>
              <span className="text-sm text-gray-700">High: &gt;50 kg</span>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
          <h3 className="font-medium text-gray-900 mb-3">💡 How to Improve Your Ranking</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-700">
            <div>
              <strong>🚗 Transport:</strong> Walk, cycle, or use public transport
            </div>
            <div>
              <strong>⚡ Energy:</strong> Use LED lights and energy-efficient appliances
            </div>
            <div>
              <strong>🍽️ Food:</strong> Choose plant-based meals more often
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
