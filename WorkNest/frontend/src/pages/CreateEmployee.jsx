import React, { useState } from 'react'
import api from '../services/api'

const CreateEmployee = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    })

    const handleInput = (e)=>{
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = async ()=>{
        try {
            const token  = localStorage.getItem("token")
            const res = await api.post("/api/manager/create-employee", form, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            alert("Employee Created")
            console.log(res.data)
        } catch (error) {
            console.log(error.response?.data?.message)
        }
    }
  return (
    <div className='flex justify-center items-center min-h-screen bg-black'>
        <div className='w-120 bg-white p-6 rounded-lg shadow-2xl'>
            <h2 className='text-2xl font-semibold  text-center mb-4'>Create Employee</h2>
            {
                Object.keys(form).map((field)=>(
                    <input
                    className='w-full mb-4 p-2 bg-gray-200 rounded-lg text-lg focus:outline-none focus: border-gray-400 focus:border-1' 
                    key={field}
                    name={field}
                    placeholder={field}
                    type={field}
                    onChange={handleInput}
                    />
                ))
            }

            <button onClick={handleSubmit} className='w-full bg-black py-2 rounded-lg text-white mt-3 hover:bg-gray-900 cursor-pointer'>Create Employee</button>

        </div>
      
    </div>
  )
}

export default CreateEmployee
