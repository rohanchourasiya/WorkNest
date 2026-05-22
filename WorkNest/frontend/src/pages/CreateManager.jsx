import React from 'react'
import { useState, useEffect } from 'react'
import api from '../services/api.js'
import { useNavigate } from 'react-router-dom'

const CreateManager = () => {
    const navigate = useNavigate()
    const [form, setFrom] = useState({name: "", email: "", password: ""})
    const handleChange = (e)=>{
        setFrom({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = async ()=>{
        try {
            const token = localStorage.getItem("token")
            console.log("token", token)

            const res = await api.post("/api/auth/create-manager", form, {
                headers:{
                    Authorization: `Bearer ${token}`
                }
            })

            console.log(res.data)
            alert("Manager Created Successfully")
            navigate("/login")
            
        } catch (error) {
            console.log(error.response?.data)
        }

    }
    const data = ["name", "email", "password"]

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>
        <div className='w-100 rounded-lg bg-white shadow-xl p-7'>
            <h2 className='text-xl font-bold mb-4 text-center   '>Create Manager</h2>
            {data.map((field)=>(
                <input 
                key={field}
                placeholder={field}
                name={field}
                type={field==="password"? "password": "text"}
                className='p-2 mb-3 w-full rounded-xl focus:border focus:outline-none focus:border-gray-400'
                onChange={handleChange}
                />
            ))}
            <button onClick={handleSubmit} className='w-full rounded-lg font-semibold cursor-pointer bg-black text-white py-2 hover:bg-gray-900'>Create</button>

        </div>
      
    </div>
  )
}

export default CreateManager
