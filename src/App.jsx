import React from 'react'
import LoginForm from './Components/LoginForm'
import { useState } from 'react'
import DashBoard from './Components/DashBoard'

function App() {
  
  const [isLogin,setIsLogin]=useState(false)

  const [UserData,setUserData]=useState({
    UserName:"",
    Email:"",
    Password:""
  })

  return (
    <div className=' bg-slate-900 h-screen w-screen flex justify-center items-center'>

      {isLogin===false && <LoginForm UserData={UserData} setUserData={setUserData} setIsLogin={setIsLogin}/>}

      {isLogin && <DashBoard UserData={UserData} setUserData={setUserData}/>}
    </div>
  )
}

export default App