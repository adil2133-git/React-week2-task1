import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Registration() {

    const navigate = useNavigate()
  return (
    <div className='register-container'>
        <form>
            <h1>Registration Page</h1>
            <hr />

            <div className='field'>
                <p>FullName</p>
                <input type='text' placeholder='Enter your full name' />
            </div>

            <div className='field'>
                <p>Email</p>
                <input type='email' placeholder='Enter your email' />
            </div>

            <div className='field'>
                <p>Password</p>
                <input type='password' placeholder='Enter your passwordd' />
            </div>

            <div className='field'>
                <p>Confirm Password</p>
                <input type='password' placeholder='Re-enter your password' />
            </div>

            <button onClick={(e) => {
                e.preventDefault()
                navigate('/login')}}>Register</button>

        </form>
    </div>
  )
}
