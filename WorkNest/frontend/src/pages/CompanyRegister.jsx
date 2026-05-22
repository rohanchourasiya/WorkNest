// import React, { useState } from 'react'
// import api from '../services/api.js'
// import { useNavigate } from 'react-router-dom'

// const CompanyRegister = () => {
//     const navigate = useNavigate()
//     const [form, setForm] = useState({
//   companyName: "",
//   companyEmail: "",
//   companyPhone: "",
//   website: "",
//   industryType: "",
//   companySize: "",
//   subscriptionPlan: "",
//   address: {
//     street: "",
//     city: "",
//     state: "",
//     country: "",
//     pincode: ""
//   },
//   adminName: "",
//   adminEmail: "",
//   adminPassword: "",
//   adminPhone: ""
//     })

//     const handleChange = (e)=>{
//         setForm({...form, [e.target.name]: e.target.value})
//     }

//     const handleSubmit = async ()=>{
//         try {
//             const res = await api.post("/api/company/register", form)
//             console.log(res.data)
//             alert("Company Registered Successfully")
//             navigate("/login")
//         } catch (error) {
//             console.log(error.response?.data?.message)
//         }
//     }
//   return (
//     <div className='min-h-screen flex justify-center items-center bg-black'>
//         <div className='w-120 border p-6 bg-white rounded-lg shadow-2xl'>
//             <h2 className='text-2xl font-bold text-center mb-3'>Register Company</h2>
//             {
//                 Object.keys(form).map((field)=>(
//                     <input
//                     className='w-full p-2 mb-3 rounded-lg bg-gray-200 font-semibold text-black focus:outline-none focus:border-1 focus:border-gray-400' 
//                     key={field}
//                     name={field}
//                     placeholder={field}
//                     type={field.includes("Password")?"password": "text"}
//                     onChange={handleChange}/>
//                 ))
//             }

//             <button onClick={handleSubmit} className='w-full bg-black text-white py-2 rounded-lg hover:bg-gray-900 cursor-pointer'>Register Company</button>

//         </div>
      
//     </div>
//   )
// }

// export default CompanyRegister



////



import React, { useState } from 'react'
import api from '../services/api.js'
import { useNavigate } from 'react-router-dom'

const CompanyRegister = () => {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    companyName: "",
    companyEmail: "",
    companyPhone: "",
    website: "",
    industryType: "",
    companySize: "",
    subscriptionPlan: "",
    address: {
      street: "",
      city: "",
      state: "",
      country: "",
      pincode: ""
    },
    adminName: "",
    adminEmail: "",
    adminPassword: "",
    adminPhone: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name.startsWith("address.")) {
      const key = name.split(".")[1]
      setForm({
        ...form,
        address: {
          ...form.address,
          [key]: value
        }
      })
    } else {
      setForm({ ...form, [name]: value })
    }
  }

  const handleSubmit = async () => {
    try {
      await api.post("/api/company/register", form)
      alert("OTP Sent Successfully")
      navigate("/verify", {
        state: {
          companyEmail: form.companyEmail,
          adminEmail: form.adminEmail
        }
      })
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed")
    }
  }

  return (
    <div className='min-h-screen flex justify-center items-center bg-gradient-to-br from-black to-gray-900'>
      <div className='w-[520px] max-h-[90vh] overflow-y-auto border p-6 bg-gray-200 rounded-xl shadow-2xl flex flex-col'>

        <h2 className='text-2xl font-bold text-center mb-4'>Company Registration</h2>

        {/* Company Info */}
        <h3 className='font-bold mb-2 text-black text-lg'>Company Details</h3>

        <input name="companyName" placeholder="Company Name" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />
        <input name="companyEmail" placeholder="Company Email" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />
        <input name="companyPhone" placeholder="Company Phone" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />
        <input name="website" placeholder="Website" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />
        <input name="industryType" placeholder="Industry Type" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />

        <select name="companySize" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2">
          <option value="">Select Company Size</option>
          <option value="1-10">1-10</option>
          <option value="11-50">11-50</option>
          <option value="51-200">51-200</option>
          <option value="201-500">201-500</option>
          <option value="500+">500+</option>
        </select>

        <select name="subscriptionPlan" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2">
          <option value="">Select Plan</option>
          <option value="free">Free</option>
          <option value="basic">Basic</option>
          <option value="pro">Pro</option>
          <option value="enterprise">Enterprise</option>
        </select>

        {/* Address */}
        <h3 className='font-bold mb-2 text-black text-lg'>Company Address</h3>

        <input name="address.street" placeholder="Street" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />
        <input name="address.city" placeholder="City" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />
        <input name="address.state" placeholder="State" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />
        <input name="address.country" placeholder="Country" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />
        <input name="address.pincode" placeholder="Pincode" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />

        {/* Admin */}
        <h3 className='font-bold mb-2 text-black text-lg'>Admin Details</h3>

        <input name="adminName" placeholder="Admin Name" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />
        <input name="adminEmail" placeholder="Admin Email" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />
        <input name="adminPhone" placeholder="Admin Phone" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />
        <input name="adminPassword" type="password" placeholder="Admin Password" onChange={handleChange} className="input p-2 bg-white rounded-lg text-black text-sm m-2" />

        <button
          onClick={handleSubmit}
          className='w-full mt-4 bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition-all'
        >
          Register Company
        </button>
      </div>
    </div>
  )
}

export default CompanyRegister
