const generateOtpExpiry = ()=>{
    let expiryTime = new Date(Date.now()+ 20*60*1000)
    return expiryTime
}

// console.log(generateOtpExpiry())

export default generateOtpExpiry