'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { FaPhone, FaTimesCircle, FaWhatsapp } from 'react-icons/fa'

const PopUp = () => {
    
  return (
    <>


    <div className='relative rounded-2xl bg-slate-100 w-[280px] flex h-[200px] shadow-2xl flex-col items-center pt-7 gap-10'>
        <h1 className='text-xl font-semibold text-[#fa6969]'>Order Via</h1>
        <div className='flex gap-10'>
        <Link href={'https://wa.me/+15197254996'}><FaWhatsapp className='text-5xl text-green-600'/></Link>
        <Link href={'tel:+1(519)725-4996'}><FaPhone className='text-5xl text-blue-600'/></Link>
        </div>
       
    </div>

</>

  )
}

export default PopUp