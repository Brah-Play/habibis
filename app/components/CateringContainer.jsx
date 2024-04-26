'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import List from './List'
import PopUp from './PopUp'
import { FaTimesCircle } from 'react-icons/fa'

const CateringContainer = ({url,food,children}) => {
  const  [isOpen, setIsOpen] = useState(false)

  function handleclick(){
    setIsOpen(true)
  }
  return (
    <div className='flex items-center flex-col shadow-md gap-1 rounded-3xl md:w-[500px] w-full pb-5 bg-slate-100'>
        <div className='h-[250px] w-full'>
            <Image
            src={url}
            width={200}
            height={400}
            alt='image'
            className='w-full rounded-t-2xl h-[250px] object-cover'/>
        </div>
        <div className='flex flex-col gap-2 items-center px-2 md:px-5 w-full'onClick={handleclick}>
            <h1 className='text-center text-3xl p-2 text-[#fa6969] font-bold'>{food}</h1>
         {children} 
        </div>
        {
          isOpen &&
        <div className='fixed md:w-[900px] w-[350px] bg-transparent md:h-[600px] h-[800px] top-20 md:left-44 flex items-center justify-center' onClick={()=>setIsOpen(false)}>
          <PopUp/>
          <div className='absolute left-[92%] bottom-[92%] cursor-pointer' onClick={()=>setIsOpen(false)}>
            <FaTimesCircle className='text-slate-900 text-3xl '/>
        </div>
        </div>
        }

    </div>
  )
}

export default CateringContainer