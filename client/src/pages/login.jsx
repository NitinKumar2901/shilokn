import { useState } from 'react';
import { Mail, Phone, Lock, BookOpen, User, Shield, Loader } from 'lucide-react'; // Added Loader icon
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // 1. Import Axios

export const Login = ({ onLogin }) => {
  const [role, setRole] = useState('teacher'); // Keeping this if you need it later
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false); // 2. Loading state
  const [error, setError] = useState(''); // 3. Error state

  const Navigate = useNavigate();

  const handleSubmit = async (e) => { // Made async
    e.preventDefault(); // Prevent page reload
    setError(''); // Clear previous errors

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setIsLoading(true);

    try {
      // 4. Send Data to Backend
      // Replace with your actual Backend URL (e.g., http://localhost:5000/api/login)
      const response = await axios.post('http://http://172.30.4.201:5000//api/auth/login', {
        email: email,
        password: password
      });

      // 5. Handle Success
      console.log("Login Success:", response.data);
      
      // Store token if your backend sends one (Common practice)
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }

      // Call the parent onLogin function with the user data from backend
      onLogin(response.data.user || { email, role }); 

    } catch (err) {
      // 6. Handle Error
      console.error("Login Failed:", err);
      // Check if backend sent a specific error message
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Login failed. Please check your connection.");
      }
    } finally {
      setIsLoading(false); // Stop loading spinner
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

        <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">Welcome Back</h2>
        <p className="text-gray-600 mb-6 text-center">Sign in to continue your learning journey</p>

        {/* Error Message Display */}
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
                placeholder="teacher@school.edu"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>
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

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500" />
              <span className="text-gray-600">Remember me</span>
            </label>
            <a href="#forgot" className="text-emerald-600 hover:text-emerald-700 font-medium">
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            disabled={isLoading} // Disable button while loading
            className={`w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold cursor-pointer flex items-center justify-center ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isLoading ? (
               // Simple loading spinner
               <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
              "Sign In"
            )}
          </button>

          <p className="text-center text-gray-600 text-sm">
            Don't have an account?{' '}
            <span 
              onClick={() => Navigate('/signup')} 
              className="text-emerald-600 hover:text-emerald-700 font-medium cursor-pointer"
            >
              Sign Up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;