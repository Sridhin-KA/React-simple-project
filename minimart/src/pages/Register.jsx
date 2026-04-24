import React,{useState} from 'react'
import { Link,useNavigate } from 'react-router-dom'


function Register() {
    const [user,setUser] = useState({
        email:"",
        password:""
    })
    const navigate = useNavigate()
    const handleChange = (e)=>{
        setUser({
            ...user,
            [e.target.name]:e.target.value,
        })
    }
const handleSubmit = () => {
    // Empty field check
    if (!user.email || !user.password) {
        alert("All fields are required")
        return
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(user.email)) {
        alert("Enter valid email address")
        return
    }

    // Password validation
    // minimum 6 chars, 1 uppercase, 1 lowercase, 1 number
    const passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/

    if (!passwordPattern.test(user.password)) {
        alert(
            "Password must contain minimum 6 characters, one uppercase, one lowercase and one number"
        )
        return
    }

    let users =
        JSON.parse(localStorage.getItem('Customer')) || []

    const exist = users.find(
        item => item.email === user.email
    )

    if (exist) {
        alert("User already exists")
        return
    }

    users.push(user)

    localStorage.setItem(
        'Customer',
        JSON.stringify(users)
    )

    alert("Registration successful")
    navigate('/login')
}
    return (
        <div>
            <h1>Register</h1>
           
           <input type="email" name='email' onChange={handleChange} placeholder='Enter your email' />
           <br /><br />
           <input type="password"onChange={handleChange} name='password' placeholder='Enter your password' />
           <br /><br />
            <button onClick={handleSubmit}>Register</button>
            <br />
            <p>Already have an account? <Link to="/login">Login</Link></p>
            <br />
                <Link to="/">Go to Home</Link>

            
        </div>
    )
}

export default Register
