import Link from 'next/link'
import React from 'react'
import { FaWhatsapp } from 'react-icons/fa6'

const Whatsapp = () => {
  return (
    <Link href={'https://wa.me/+15197254996'} className='fixed z-50 right-0 '>
        <FaWhatsapp className='text-[#fa6969] text-5xl'/>
    </Link>
  )
}

export default Whatsapp
