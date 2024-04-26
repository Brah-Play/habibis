'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import Button from './Button'
import { FaCartShopping } from 'react-icons/fa6'
import PopUp from './PopUp'
import { FaTimesCircle } from 'react-icons/fa'

const MenuContainer = ({name,image,price,}) => {
  const  [isOpen, setIsOpen] = useState(false)

  function handleclick(){
    setIsOpen(true)
  }

  return (
    <div className='flex flex-col items-center bg-slate-200 rounded-3xl w-[300px] pb-14'>
        <div className='w-full rounded-3xl'>
            <Image
            src={image}
            width={200}
            height={200}
            alt='food'
            className='w-full h-[200px] object-cover rounded-t-3xl'/>
        </div>
        <div className='flex flex-col items-center gap-7 p-7'>
        <h2 className='text-2xl text-center text-slate-600'>{name}</h2>
        <h2 className='text-2xl font-bold text-[#fa6969]'><span>CA&#36;</span>{price}</h2>

        </div>
        <div>
            <button className='flex items-center text-slate-50 gap-2 bg-[#fa6969] w-[100px] h-[40px] justify-center p-1 rounded-xl px-2' onClick={handleclick}><FaCartShopping className='text-sm'/><span>Order</span></button>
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

export default MenuContainer