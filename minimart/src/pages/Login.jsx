import React, { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import './Login.css'
function Login() {
    const [data,setData] = useState({
        email:'',
        password:''
    })
    const navigate = useNavigate()

    function handleChange(e){
        setData({
            ...data,
            [e.target.name]:e.target.value,
        })
    }
    const handleLogin =()=>{
      let adminemail = 'admin@gmail.com'
     let adminpassword = 'admin123'
        if (!data.email || !data.password){
            alert("all fields are required")
            return
        }
        if (data.email===adminemail && data.password === adminpassword){
            localStorage.setItem('auth','true')
            localStorage.setItem('currentuser','admin')
            alert('Admin login successful')
            navigate('/admin')
            return

        }
        let users = JSON.parse(localStorage.getItem('Customer')) || []
        const validateuser = users.find(item => item.email===data.email && item.password===data.password)
        
        if (validateuser){
            localStorage.setItem('auth','true')
            localStorage.setItem('currentuser',JSON.stringify(validateuser))
            alert('Login successful')
            navigate('/')
        }
        else{
            alert('Invalid email or password')
        }
        }

    return (
        <div className="login-container">
        <div className="login-card">
            <h1>Login Page</h1>
            <input type="email" name='email' onChange={handleChange} placeholder='Enter your email' />
            <br /><br />
            <input type="password" name='password' onChange={handleChange} placeholder='Enter your password' /> 
            <br /><br />
            <button onClick={handleLogin}>Login</button>
            <p>Don't have an account? <Link to="/register">Register</Link></p>
            <Link to="/">Go to Home</Link>
        </div>
    </div>
    )
}

export default Login
