import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { auth } from '../Config/FirebaseConfig';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import Loader from '../Loader';
import toast from 'react-hot-toast';
const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading]  = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  // const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.email || !formData.password || !formData.confirmPassword) {
      toast.error('All fields are required!');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }
    
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long!');
      return;
    }
    
    if (!formData.agreeToTerms) {
      toast.error('You must agree to the terms and conditions!');
      return;
    }

    try {
       setLoading(true)
       await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      toast.success("Registration is Successfull");
      navigate("/login")
    } catch (error) {
      console.error(error);
      toast.error("Failed to create an account, please try again later");
      setLoading(false)
    }
  };

  return (
    <div className='flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900 p-4'>
      {loading && <Loader />}
      <div className='dark:bg-gray-800  bg-gray-100 w-full max-w-md rounded-lg shadow-lg p-6 mt-10'>
        <h2 className='text-center text-2xl font-semibold mb-6 dark:text-gray-100'>Create Account</h2>
        {/* {error && <p className='text-red-500 text-sm text-center mb-4 p-2 bg-red-100 dark:bg-red-900/20 rounded'>{error}</p>} */}
        
        <form onSubmit={handleSubmit} className='flex flex-col space-y-4'>
          <div>
            <label htmlFor="email" className='block mb-1 dark:text-gray-100'>Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder='Enter your email'
              value={formData.email}
              onChange={handleChange}
              className='w-full dark:bg-gray-100 bg-white rounded dark:text-gray-800 p-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500'
            />
          </div>
          
          <div>
            <label htmlFor="password" className='block mb-1 dark:text-gray-100'>Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder='Create a password'
              value={formData.password}
              onChange={handleChange}
              className='w-full dark:bg-gray-100 bg-white rounded dark:text-gray-800 p-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500'
            />
          </div>
          
          <div>
            <label htmlFor="confirmPassword" className='block mb-1 dark:text-gray-100'>Confirm Password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder='Confirm your password'
              value={formData.confirmPassword}
              onChange={handleChange}
              className='w-full dark:bg-gray-100 bg-white rounded dark:text-gray-800 p-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500'
            />
          </div>
          
          <div className='flex items-start space-x-2'>
            <input
              id="agreeToTerms"
              name="agreeToTerms"
              type="checkbox"
              checked={formData.agreeToTerms}
              onChange={handleChange}
              className='mt-1'
            />
            <label htmlFor="agreeToTerms" className='text-sm dark:text-gray-100'>
              I agree to the <a href="#" className='text-blue-500 hover:underline'>Terms and Conditions</a>
            </label>
          </div>
          
          <button
            type="submit"
            className='w-full p-3 cursor-pointer rounded bg-blue-800 dark:bg-blue-400 text-white dark:text-blue-800 hover:bg-blue-600 dark:hover:bg-blue-700 dark:hover:text-blue-300 transition-colors font-medium'
          >
            Create Account
          </button>
        </form>
        
        <div className='text-center mt-6 pt-4 border-t border-gray-300 dark:border-gray-700'>
          <p className='text-sm dark:text-gray-100'>
            Already have an account? <Link to="/login" className='text-blue-500 hover:underline'>Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;