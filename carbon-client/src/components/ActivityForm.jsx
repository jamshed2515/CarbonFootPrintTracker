import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ActivityForm = ({ token }) => {
  const [formData, setFormData] = useState({
    type: 'transport',
    amount: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const activityTypes = [
    { value: 'transport', label: 'Transport', icon: '🚗', unit: 'km', description: 'Car, bus, train, or plane travel' },
    { value: 'electricity', label: 'Electricity', icon: '⚡', unit: 'kWh', description: 'Home or office electricity usage' },
    { value: 'food', label: 'Food', icon: '🍽️', unit: 'meals', description: 'Meat-based meals consumed' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (!formData.amount || formData.amount <= 0) {
      setError('Please enter a valid amount');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5001/api/activities', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(`Activity logged successfully! Carbon impact: ${data.carbonValue.toFixed(2)} kg CO₂`);
        setFormData({ type: 'transport', amount: '' });
        setTimeout(() => {
          navigate('/');
        }, 2000);
      } else {
        setError(data.msg || 'Failed to log activity');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getSelectedActivity = () => {
    return activityTypes.find(type => type.value === formData.type);
  };

  const selectedActivity = getSelectedActivity();

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Log Your Activity</h1>
          <p className="text-gray-600">Track your daily activities and their carbon impact</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-6">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Activity Type Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Activity Type
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activityTypes.map((type) => (
                <div
                  key={type.value}
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                    formData.type === type.value
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setFormData({ ...formData, type: type.value })}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">{type.icon}</div>
                    <div className="font-medium text-gray-900">{type.label}</div>
                    <div className="text-sm text-gray-600 mt-1">{type.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Amount Input */}
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
              Amount ({selectedActivity?.unit})
            </label>
            <div className="relative">
              <input
                id="amount"
                name="amount"
                type="number"
                step="0.1"
                min="0"
                required
                value={formData.amount}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                placeholder={`Enter amount in ${selectedActivity?.unit}`}
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="text-gray-500 text-sm">{selectedActivity?.unit}</span>
              </div>
            </div>
            <p className="mt-1 text-sm text-gray-600">
              {selectedActivity?.description}
            </p>
          </div>

          {/* Carbon Impact Preview */}
          {formData.amount && formData.amount > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-medium text-blue-900 mb-2">Estimated Carbon Impact</h3>
              <p className="text-blue-700">
                This activity will add approximately{' '}
                <span className="font-semibold">
                  {(formData.amount * (formData.type === 'transport' ? 0.21 : formData.type === 'electricity' ? 0.5 : 2.5)).toFixed(2)} kg CO₂
                </span>{' '}
                to your carbon footprint.
              </p>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
            >
              {loading ? 'Logging Activity...' : 'Log Activity'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Cancel
            </button>
          </div>
        </form>

        {/* Tips */}
        <div className="mt-8 bg-gray-50 rounded-lg p-6">
          <h3 className="font-medium text-gray-900 mb-3">💡 Tips for Accurate Tracking</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• For transport: Use your odometer or GPS app to measure distance</li>
            <li>• For electricity: Check your monthly bill and divide by days</li>
            <li>• For food: Count meat-based meals (vegetarian meals have much lower impact)</li>
            <li>• Be consistent with your measurements for better tracking</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ActivityForm;
