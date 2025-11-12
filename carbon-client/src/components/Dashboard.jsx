import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

 const Dashboard = ({ token }) => {
   const [summary, setSummary] = useState(null);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState('');
   const [showAllActivities, setShowAllActivities] = useState(false);

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/activities/summary', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setSummary(data);
      } else {
        setError('Failed to fetch summary');
      }
    } catch (error) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'transport': return '🚗';
      case 'electricity': return '⚡';
      case 'food': return '🍽️';
      default: return '📊';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getCarbonLevel = (total) => {
    if (total < 10) return { level: 'Low', color: 'text-green-600', bg: 'bg-green-100' };
    if (total < 25) return { level: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100' };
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

  const carbonLevel = getCarbonLevel(summary?.total || 0);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
             {/* Hero Header */}
       <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl shadow-xl p-8 text-white">
         <div className="flex items-center justify-between">
           <div className="flex items-center space-x-4">
             <div className="p-3 rounded-full bg-white/20 backdrop-blur-sm">
               <span className="text-4xl">🌱</span>
             </div>
             <div>
               <h1 className="text-4xl font-bold mb-2">Carbon Dashboard</h1>
               <p className="text-green-100 text-lg">Track your environmental impact and make sustainable choices</p>
             </div>
           </div>
           <div className="hidden md:block">
             <div className="text-right">
               <div className="text-3xl font-bold">{summary?.total?.toFixed(2) || '0'} kg</div>
               <div className="text-green-100">Total CO₂</div>
             </div>
           </div>
         </div>
       </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Footprint</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {summary?.total?.toFixed(2) || '0'} kg
              </p>
              <p className="text-sm text-gray-500 mt-1">CO₂ equivalent</p>
            </div>
            <div className="p-3 rounded-full bg-green-100">
              <span className="text-2xl">🌱</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Activities</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {summary?.recentActivities?.length || 0}
              </p>
              <p className="text-sm text-gray-500 mt-1">Tracked entries</p>
            </div>
            <div className="p-3 rounded-full bg-blue-100">
              <span className="text-2xl">📊</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Impact Level</p>
              <p className={`text-3xl font-bold mt-2 ${carbonLevel.color}`}>
                {carbonLevel.level}
              </p>
              <p className="text-sm text-gray-500 mt-1">Current status</p>
            </div>
            <div className={`p-3 rounded-full ${carbonLevel.bg}`}>
              <span className="text-2xl">📈</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">This Week</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {summary?.recentActivities?.filter(a => {
                  const weekAgo = new Date();
                  weekAgo.setDate(weekAgo.getDate() - 7);
                  return new Date(a.date) > weekAgo;
                }).length || 0}
              </p>
              <p className="text-sm text-gray-500 mt-1">Recent activities</p>
            </div>
            <div className="p-3 rounded-full bg-orange-100">
              <span className="text-2xl">📅</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/add-activity"
            className="group bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">➕</span>
              <div>
                <div className="text-lg">Add Activity</div>
                <div className="text-green-100 text-sm">Log new entry</div>
              </div>
            </div>
          </Link>
          <Link
            to="/suggestions"
            className="group bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">💡</span>
              <div>
                <div className="text-lg">Get Tips</div>
                <div className="text-blue-100 text-sm">Personalized advice</div>
              </div>
            </div>
          </Link>
          <Link
            to="/leaderboard"
            className="group bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white p-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🏆</span>
              <div>
                <div className="text-lg">Leaderboard</div>
                <div className="text-purple-100 text-sm">Compare rankings</div>
              </div>
            </div>
          </Link>
        </div>
      </div>

             {/* Recent Activities */}
       <div className="bg-white rounded-xl shadow-lg p-8">
         <div className="flex items-center justify-between mb-6">
           <h2 className="text-2xl font-bold text-gray-900">Recent Activities</h2>
           <button
             onClick={() => setShowAllActivities(!showAllActivities)}
             className="text-green-600 hover:text-green-700 font-semibold text-sm flex items-center space-x-1 transition-colors"
           >
             <span>{showAllActivities ? 'Show Less' : 'View All'}</span>
             <span className={`transform transition-transform ${showAllActivities ? 'rotate-90' : ''}`}>→</span>
           </button>
         </div>
                 {summary?.recentActivities?.length > 0 ? (
           <div className="space-y-3 activity-list">
             {(showAllActivities ? summary.recentActivities : summary.recentActivities.slice(0, 5)).map((activity) => (
              <div key={activity._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="p-2 rounded-lg bg-white shadow-sm">
                    <span className="text-xl">{getActivityIcon(activity.type)}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 capitalize">{activity.type}</p>
                    <p className="text-sm text-gray-600">
                      {activity.amount} {activity.type === 'transport' ? 'km' : activity.type === 'electricity' ? 'kWh' : 'meals'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900 text-lg">{activity.carbonValue.toFixed(2)} kg</p>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">{formatDate(activity.date)}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌱</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Activities Yet</h3>
            <p className="text-gray-600 mb-6">Start tracking your carbon footprint to see your impact</p>
            <Link
              to="/add-activity"
              className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-colors shadow-lg hover:shadow-xl"
            >
              <span className="mr-2">➕</span>
              Add Your First Activity
            </Link>
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 rounded-2xl p-8 border border-green-200">
        <div className="flex items-start space-x-6">
          <div className="flex-shrink-0 p-4 rounded-full bg-green-100 shadow-sm">
            <span className="text-3xl">💡</span>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Daily Sustainability Tip</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Consider walking or cycling for short trips instead of driving. 
              A 5km car trip produces about <span className="font-semibold text-red-600">1kg of CO₂</span>, 
              while walking or cycling produces <span className="font-semibold text-green-600">zero emissions</span>!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center space-x-2 bg-white/50 rounded-lg p-3">
                <span className="text-lg">🚶‍♂️</span>
                <div>
                  <div className="font-semibold text-gray-900">Walking</div>
                  <div className="text-green-600 font-medium">0 kg CO₂</div>
                </div>
              </div>
              <div className="flex items-center space-x-2 bg-white/50 rounded-lg p-3">
                <span className="text-lg">🚴‍♂️</span>
                <div>
                  <div className="font-semibold text-gray-900">Cycling</div>
                  <div className="text-green-600 font-medium">0 kg CO₂</div>
                </div>
              </div>
              <div className="flex items-center space-x-2 bg-white/50 rounded-lg p-3">
                <span className="text-lg">🚗</span>
                <div>
                  <div className="font-semibold text-gray-900">Driving</div>
                  <div className="text-red-600 font-medium">0.21 kg CO₂/km</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
