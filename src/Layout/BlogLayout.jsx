import React from 'react'
import Blog from '../Component/Blog/Blog'
import SearchBar from '../Component/SearchBar'

const BlogLayout = () => {
  return (
    <>
        <div className='pt-16'>
          {/* <SearchBar /> */}
          <Blog  showAll={true} />
        </div>
    </>
  )
}

export default BlogLayout