'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import Button from './Button'

const CateringContainer = ({url,food,children}) => {
  const  [isOpen, setIsOpen] = useState(false)

  function handleclick(){
    setIsOpen(true)
  }
  return (
    <div className='flex items-center flex-col cursor-pointer shadow-md gap-1 rounded-3xl md:w-[500px] w-full pb-5 bg-slate-100'>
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
         <Button txt={'Tray Sizes'} url={'#tray'}/>

        </div>
      
    </div>
  )
}

export default CateringContainer