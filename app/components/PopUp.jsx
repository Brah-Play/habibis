'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { FaPhone, FaTimesCircle, FaWhatsapp } from 'react-icons/fa'

const PopUp = () => {
    
  return (
    <>


    <div className='relative rounded-2xl bg-slate-100 w-[280px] flex h-[200px] shadow-2xl flex-col items-center pt-7 gap-8'>
        <h1 className='md:text-xl text-2xl font-semibold text-[#fa6969]'>Order Via</h1>
        <div className='flex gap-10 '>
          <div className='border rounded-xl cursor-pointer shadow-xl w-16 h-14 flex items-center justify-center hover:bg-slate-300 hover:shadow-2xl '>
        <Link href={'https://wa.me/+15197254996'} target='_blank'><FaWhatsapp className='text-4xl text-green-600'/></Link>
          </div>
          <div className='border rounded-xl cursor-pointer shadow-xl w-16 h-14 flex items-center justify-center hover:bg-slate-300 hover:shadow-2xl'>
        <Link href={'tel:+1(519)725-4996'} target='_blank'><FaPhone className='text-4xl text-blue-600 '/></Link>
          </div>
        </div>
       
    </div>

</>

  )
}

export default PopUp