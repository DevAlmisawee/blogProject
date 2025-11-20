import React from 'react'
import Blog from '../Component/Blog/Blog'
import HeroSection from '../Component/HeroSection'
const HomePage = () => {
  return (
    <>
      <div className='h-100% pb-20 dark:bg-gray-900 bg-white'>
         <HeroSection />
         <Blog showAll={true} />
      </div>
    </>
  )
}

export default HomePage