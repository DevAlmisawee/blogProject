import React, { useState } from 'react'
const Checking = () => {
    const [isTrue, setIsTrue] = useState(false)
    const handleSubmit = (e) => {
        e.preventDefault()
        setIsTrue(prev => !prev)
    }
    console.log(isTrue);
  return (
    <>
      <div>
          <button onClick={handleSubmit}>{isTrue ? 'True' : 'False'}</button>
      </div>
    </>
  )
}

export default Checking