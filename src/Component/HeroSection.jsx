import React from 'react'
import { Link } from 'react-router-dom'
const HeroSection = () => {
  return (
    <>
      <div className='w-full min-h-screen dark:text-gray-100 bg-gradient-to-br from-gray-100 via-white to-gray-200 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 border-t dark:border-t-gray-700 border-t-gray-300 flex flex-col justify-center items-center text-gray-800 px-4 py-16'>
        <h1 className='text-5xl md:text-7xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400'>
          Blog Post
        </h1>
        <p className='text-xl md:text-2xl text-gray-600 dark:text-gray-300 text-center max-w-2xl leading-relaxed'>
          Search through various topics to get excited about your next read
        </p>
        <div className='mt-10 flex gap-4'>
          <Link to='/blogs'>
           <button className='px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl'>
            Explore Posts
          </button>
          </Link>
          <Link to='/about'>
          <button className='px-8 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg transition-all duration-300 hover:border-blue-600 hover:text-blue-600 dark:hover:border-blue-400 dark:hover:text-blue-400'>
            Learn More
          </button>
          </Link>
        </div>
      </div>
    </>
  )
}

export default HeroSection