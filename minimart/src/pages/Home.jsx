import React from 'react'
import { Link,useNavigate } from 'react-router-dom'

function Home() {
    const navigate = useNavigate()

    const logout = ()=>{
        localStorage.removeItem('auth')
        localStorage.removeItem('currentuser')
        alert('logout successful')
        navigate('/login')
    }
    return (
        <div>
            <h1>Welcome to Mini MArt </h1>
            <p>This is Home page</p>
             <Link to="/products">Go to Products</Link>   
             <br /><br />
            <Link to="/login">Go to Login</Link>
            <br /><br />
            <Link to="/register">Go to Register</Link>
            <br /><br />
                <Link to="/cart">Go to Cart</Link>
            <button onClick={logout}>Logout</button>
        </div>
    )
}

export default Home
