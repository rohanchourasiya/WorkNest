import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import api from '../services/api.js'

const VerifyOtp = () => {
    const navigate = useNavigate()
    const location = useLocation()

    const {companyEmail, adminEmail} = location.state || {}
    const [otp, setOtp] = useState("")
    const [loading, setLoading] = useState(false)

    const handleVerify = async ()=>{
        if(!otp) return alert("Please Enter OTP")

        try {
            setLoading(true)
            let res = await api.post("/api/company/verify", {companyEmail, adminEmail, otp})
            console.log(res.data.response)
            alert("Company Verified Successfully")
            navigate("/login")
        } catch (error) {
            alert(error.response?.data?.message|| "Invalid Otp")
        } finally{
            setLoading(false)
        }
    }
  return (
    <div className='min-h-screen flex justify-center items-center bg-linear-to-br from black to-gray-900'>
        <div className='w-105 border p-6 bg-gray-200 rounded-xl shadow-2xl'>
            <h2 className='text-2xl font-bold text-center mb-2'>Verify OTP</h2>
            <p className='text-center text-sm text-gray-600 mb-4'>
                OTP sent to:
                <br />
                <span>{companyEmail}</span>
                <br />
                <span>{adminEmail   }</span>
            </p>
            <input className='w-full p-2 bg-white rounded-lg text-black text-sm mb-3 focus:outline-none' type="text" placeholder='Enter OTP' value={otp} onChange={(e)=>setOtp(e.target.value)} />

            <button className='w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition-all cursor-pointer' onClick={handleVerify} disabled={loading}>{loading? "Verifying....": "Verify OTP"}</button>

        </div>
      
    </div>
  )
}

export default VerifyOtp
