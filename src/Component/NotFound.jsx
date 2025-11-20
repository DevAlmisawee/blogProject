import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex mt-16 items-center justify-center ">
      <div className="max-w-4xl mx-auto text-center">
        {/* Animated 404 text */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-gray-300 dark:text-gray-700 relative">
            4
            <span className="text-blue-500 animate-pulse">0</span>
            4
          </h1>
        </div>
        
        {/* Main message */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-6">
          Oops! Page Not Found
        </h2>
        
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
          The page you're looking for seems to have wandered off into the digital void. 
          Don't worry, let's get you back on track.
        </p>
        
        {/* Illustration/Image */}
        <div className="mb-10">
          <div className="w-64 h-64 mx-auto relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-full h-full text-blue-400 dark:text-blue-500" viewBox="0 0 200 200" fill="currentColor">
                <path d="M100,20a80,80,0,1,0,80,80A80,80,0,0,0,100,20Zm0,150a70,70,0,1,1,70-70A70,70,0,0,1,100,170Z"/>
                <circle cx="70" cy="90" r="10" />
                <circle cx="130" cy="90" r="10" />
                <path d="M70,130a30,30,0,0,0,60,0" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="absolute top-0 right-0 text-red-500 animate-bounce">
              <svg className="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v20M2 12h20" />
              </svg>
            </div>
          </div>
        </div>
        
        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors duration-300 shadow-md"
          >
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-medium rounded-lg transition-colors duration-300"
          >
            Go Back
          </button>
        </div>
        
        {/* Additional help */}
        <div className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Need further assistance?
          </p>
          <Link
            to="/contact"
            className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
          >
            Contact Support →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;