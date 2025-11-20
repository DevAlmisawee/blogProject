import React from 'react'

const Loader = () => {
  return (
    <>
      <div className='absolute inset-0 bg-gray-50 dark:bg-gray-800 bg-opacity-50 flex justify-center items-center z-50'>
        <div className='animate-spin ease-linear rounded-full border-8 border-t-8 border-gray-200 border-t-blue-500 h-16 w-16'></div>
      </div>
    </>
  )
}

export default Loader