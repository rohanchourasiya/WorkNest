import { Route, Routes } from 'react-router-dom'
import './App.css'
import AdminRegister from './pages/AdminRegister'
import CreateManager from './pages/CreateManager'
import Login from './pages/Login'
import CompanyRegister from './pages/CompanyRegister'
import CreateEmployee from './pages/CreateEmployee'
import VerifyOtp from './pages/VerifyOtp'

function App() {
  

  return (
    <>
    <Routes>
      <Route path={"/"} element={<CompanyRegister />} />
      <Route path={"/verify"} element={<VerifyOtp />} />
      <Route path={"/login"} element={<Login />} />
      <Route path='/create-manager' element={<CreateManager />}/>
      <Route path='/create-employee' element={<CreateEmployee />} />
      </Routes>
    </>
  )
}

export default App
