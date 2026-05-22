const generateOTP = ()=>{
   let otp = Math.floor(90000+ Math.random()*10000)
    return String(otp)
}

// console.log(generateOTP())

export default generateOTP