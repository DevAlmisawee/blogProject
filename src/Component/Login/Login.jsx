import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { auth } from '../Config/FirebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useAuth } from '../Hooks/useauthService';
import toast from 'react-hot-toast';
import Loader from '../Loader';



// Updated Login component
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { currentUser } = useAuth()

  // Redirect if already logged in
  useEffect(() => {
    if (currentUser) {
      navigate(`/userprofile/${currentUser.uid}`); // Change to your desired redirect path
    }
  }, [currentUser, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      return setError('Both fields are required!');
    }
    
    try {
      setLoading(true);
      const userCredential =  await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      navigate(`/userprofile/${user.uid}`);
      toast.success("Logged in successfully!");
    } catch (error) {
      toast.error("Failed to log in. Please check your credentials.");
      console.error(error);
      setLoading(false);
    }
     
   
  };
    const EyeOffIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.07-5.46M13.62 10.51a4 4 0 1 1-5.69-5.69M18.83 14.51a1.5 1.5 0 0 0 .17-.51c0-2.21-1.79-4-4-4a4 4 0 0 0-4.04 4.04M1 1l22 22" />
    </svg>
  );

  // SVG for the 'eye' icon (shown password)
  const EyeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2c7 0 11 8 11 8s-4 8-11 8-11-8-11-8 4-8 11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );


  return (
    <div className='flex justify-center items-center h-screen bg-gray-50 dark:bg-gray-900'>
      {loading && <Loader />}
      <div className='dark:bg-gray-800 bg-gray-100 w-80 sm:w-96 h-auto rounded-lg shadow-lg p-6'>
        <h2 className='text-center text-xl font-semibold mb-4 dark:text-gray-100'>Login</h2>
        <form onSubmit={handleSubmit} className='flex flex-col'>
          <label htmlFor="email" className='mb-1 dark:text-gray-100'>Email</label>
          <input
            id="email"
            type="email"
            placeholder='Enter your email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='dark:bg-gray-100 rounded-xl bg-white  dark:text-gray-800 mb-4 p-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500'
            required
          />
          <label htmlFor="password" className='mb-1 dark:text-gray-100'>Password</label>
          <div className='relative'>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder='Enter your password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 mb-4 py-3 pr-12 text-gray-700 bg-gray-50 border border-gray-300 rounded-xl focus:border-blue-500 focus:ring-blue-500 focus:outline-none transition-colors duration-200"
              required
          />
          <div className='absolute inset-y-0 right-0 flex items-center pr-2'>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className='focus:outline-none'
            >
              {showPassword ? <EyeIcon /> : <EyeOffIcon />}
            </button>
          </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className='p-2 rounded bg-blue-500 dark:bg-blue-500 text-white dark:text-gray-800 hover:bg-blue-700 dark:hover:bg-blue-300 transition-colors disabled:opacity-50'
          >
            {loading ? 'Logging in...' : 'Submit'}
          </button>
        </form>
        <div className='text-center mt-4'>
          <a href="#" className='text-sm text-gray-600 dark:text-gray-400 hover:underline'>Forgot Password?</a>
        </div>
        <div className='text-center mt-2'>
          <p className='text-sm dark:text-gray-100'>
            Don't have an account? <Link to="/register" className='text-blue-500 hover:underline'>Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;