import React from 'react'
import { useState } from 'react'
import api from '../services/api.js'
import { useNavigate } from 'react-router-dom'

const AdminRegister = () => {
    const naviate = useNavigate()
    const [form, setFrom] = useState({
        name: "",
        email:"",
        password: "",
        secretKey: ""
    })

    const handleChange  = (e)=>{
        setFrom({...form, [e.target.name]:e.target.value})
    }

    const handleSubmit = async ()=>{
        const res = await api.post("/api/auth/admin-signup", form)
        console.log(res.data)
        alert("Welcome admin, Please Login")
        naviate("/login")
    }

    const data = ["name", "email", "password", "secretKey"]
  return (
    <div className=' relative min-h-screen flex justify-center items-center bg-[url("bg-image2.png")] bg-cover bg-center '>
        <div className='absolute inset-0 flex justify-center items-center bg-black/50'>
         <div className='w-120 border p-6 rounded-lg bg-white shadow-4xl '>
            <p className='text-center text-xs text-gray-700 mb-3'>Welcome to WorkNest Admin Panel</p>
            <h2 className='font-semibold text-xl text-center mb-3'>Admin Register</h2>
            {data.map((field)=>(
                <input className='border-none p-3  mb-3 w-full rounded-xl mt-2 font-semibold focus:border-gray-200 transition ' key={field} name={field} placeholder={field} type={field==="password"?"password": "text"} onChange={handleChange} />
            ))}

            <button onClick={handleSubmit} className='bg-black tracking-wide text-white py-2 w-full rounded-lg cursor-pointer hover:bg-gray-900 mt-4'>Create Admin</button>
            </div>

        </div>
      
    </div>
  )
}

export default AdminRegister
