import React, { useState } from 'react'
import api from "../services/api.js"
import {useNavigate} from "react-router-dom"

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const handleLogin = async ()=>{
        try {
            const res = await api.post("/api/auth/login", {email, password})

            localStorage.setItem("token", res.data.data.token)
            localStorage.setItem("role", res.data.role)

            alert("Login Successfull")
            console.log("Login Success", res.data)
            navigate("/create-employee")
        } catch (error) {
            console.log(error.response?.data)
        }
    }
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>
        <div className='w-96  p-6 rounded-lg bg-white shadow-xl'>
            <h2 className='text-xl font-bold mb-4 text-center'>Login</h2>
            <input className='boder p-2 mb-3 w-full rounded-lg' type="text" placeholder='Enter email' onChange={(e)=>setEmail(e.target.value)} />
            <input className='border p-2 mb-3 w-full rounded-lg' type="password" placeholder='Enter password' onChange={(e)=>setPassword(e.target.value)} />
            <button onClick={handleLogin} className=' w-full bg-black text-white py-2 rounded-lg cursor-pointer'>Login</button>

        </div>
      
    </div>
  )
}

export default Login
