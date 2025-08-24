import React from 'react'

function DashBoard({UserData,setUserData}) {
  return (
    <div className='w-screen h-screen'>
        <div className='w-full bg-white text-black/90 flex items-center px-5 text-2xl h-[70px]'>
        DashBoard
        </div>

        <div className='w-full h-[calc(100vh-70px)] flex justify-center items-center'>
                <div className='bg-white text-black/80 max-w-[400px] py-5 w-[90%] flex flex-col items-center rounded-md'>
                  <h2 className='text-center text-3xl '>WelCOme <span>{UserData.UserName}</span></h2>
                  <p className='mb-5'>Your Email Is <span>{UserData.Email}</span></p>
                  <button className='px-10 py-2 text-center bg-slate-800 text-white'>Ok</button>
                </div>
        </div>
    </div>
  )
}

export default DashBoard