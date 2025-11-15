import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function () {

  const navigate = useNavigate()
  return (
    <div>
        <form>
            <h1>Login Page</h1>
            <hr />

            <div>
                <p>Email</p>
                <input type='email' placeholder='Enter your email' />
            </div>

            <div>
                <p>Password</p>
                <input type='password' placeholder='Enter your password' />
            </div>

            <button onClick={(e) => {
              e.preventDefault()
              navigate('/home')}}>Login</button>
        </form>
    </div>
  )
}
