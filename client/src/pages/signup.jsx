import { useState } from 'react';
import { Mail, Phone, Lock, BookOpen, Loader } from 'lucide-react'; // Added Loader icon
import axios from 'axios'; // 1. Import Axios
import { useNavigate } from 'react-router-dom'; // Assuming you use react-router for navigation

export const Signup = ({ onSignup }) => {
  const [role, setRole] = useState('teacher');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [schoolCode, setSchoolCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // New States for UI feedback
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate(); // For redirecting to login page

  const handleSubmit = async (e) => { // Made async
    e.preventDefault(); // Prevent default form submission
    setError(''); // Clear previous errors

    // 1. Basic Validation
    if (!email || !phone || !schoolCode || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      // 2. Send Data to Backend
      // Replace with your actual Backend URL
      const response = await axios.post('http://http://172.30.4.201:5000//api/auth/signup', {
        email,
        phone,
        schoolCode,
        password,
        role
      });

      // 3. Handle Success
      console.log("Signup Success:", response.data);
      
      // Option A: Log them in immediately (if your API returns a token)
      if (onSignup) {
          onSignup(response.data);
      }
      
      // Option B: Redirect to Login page
      // navigate('/login'); 

    } catch (err) {
      // 4. Handle Error
      console.error("Signup Failed:", err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message); // Show backend error (e.g., "Email already exists")
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="flex items-center justify-center space-x-2 mb-8">
          <BookOpen className="w-10 h-10 text-emerald-600" />
          <h1 className="text-3xl font-bold text-gray-800">
            Teacher<span className="text-emerald-600">Connect</span>
          </h1>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">Create Account</h2>
        <p className="text-gray-600 mb-6 text-center">Join thousands of educators transforming education</p>

        {/* Error Alert Box */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@school.edu"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">School Code</label>
            <input
              type="text"
              value={schoolCode}
              onChange={(e) => setSchoolCode(e.target.value)}
              placeholder="SC-123456"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
            <p className="text-xs text-gray-500 mt-1">Contact your school admin for this code</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold cursor-pointer flex items-center justify-center ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isLoading ? (
               <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
              "Create Account"
            )}
          </button>

          <p className="text-center text-gray-600 text-sm">
            Already have an account?{' '}
            <span 
                onClick={() => navigate('/login')} // Updated to use useNavigate
                className="text-emerald-600 hover:text-emerald-700 font-medium cursor-pointer"
            >
              Sign In
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};
export default Signup;