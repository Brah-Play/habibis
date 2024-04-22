import Image from 'next/image'
import React from 'react'

const Header = ({img,text,color}) => {
  return (
    <div className='relative bg-slate-300 w-full md:h-80 h-72 '>
        <div className='w-full md:h-80 h-72 '>
            <Image
            src={img}
            width={500}
            height={50}
            alt='image'
            className='w-full md:h-80 h-72 object-cover'/>
        </div>
        <h1 className={`relative md:bottom-44 bottom-36 text-center md:text-7xl text-5xl ${color}`}>{text}</h1>
    </div>
  )
}

export default Header