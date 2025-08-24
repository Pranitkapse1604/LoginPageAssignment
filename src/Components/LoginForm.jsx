import React, { useState } from 'react'

function LoginForm({UserData,setUserData,setIsLogin}) {
  
  
const handlesubmit=(e)=>{
    e.preventDefault()
    setIsLogin(true)
}

  return (
    <div className='max-w-[400px] h-[400px] w-[90%] bg-white p-5 flex flex-col gap-5 rounded-md'> 
        <h2 className='text-center text-3xl '>LOgin FOrm</h2>
        <form action="" className=' flex flex-col gap-5' onSubmit={handlesubmit}>
            
            <div>
                <label >UserName</label>
                <input type="text" className='h-10 w-full bg-black/10 pl-5'placeholder='Abc123' value={UserData.UserName}
                onChange={(e)=>setUserData({...UserData,UserName:e.target.value})} required/>
            </div>

            <div>
                <label >Email</label>
                <input type="email" className='h-10 w-full bg-black/10 pl-5'placeholder='abc@gmail.com' 
                value={UserData.Email}
                onChange={(e)=>setUserData({
                    ...UserData,
                    Email:e.target.value
                })} required/>
            </div>

            <div>
                <label >Password</label>
                <input type="password" className='h-10 w-full bg-black/10 pl-5'placeholder='********'
                value={UserData.Password}
                onChange={(e)=>{
                    setUserData({...UserData,Password:e.target.value})
                }} required/>
            </div>

            <button className='h-10 w-full text-center font-bold bg-slate-800 text-white cursor-pointer py-2' type='submit'>Login</button>
        </form>
    </div>
  )
}

export default LoginForm