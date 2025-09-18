import React from 'react'
import './NewsLetter.css'
function NewsaLetter() {
  return (
    <div className='newsletter'>
        <h1>Get Exclusive Letter On your Email</h1>
        <p>Subscribe our newsletter and stay updated</p>
        <div>
            <input type="email" placeholder='Enter your email Id' />
            <button>Subscribe</button>
        </div>
    </div>
  )
}

export default NewsaLetter