import React from 'react'
import { useLocation } from 'react-router-dom'

function LoginPage() {
    const location = useLocation()
    const user= location.state
    const mail= user.email
    console.log(mail)
  return (
    <div >
       <h2 className='text-center mt-5' style={{color:"#067594"}}>Welcome <span className='ms-3'>{user.name}</span> </h2>  
    </div>
  )
}

export default LoginPage