import Link from 'next/link'
import React from 'react'

const Button = ({txt,url}) => {
  return (
    <Link href={`${url}`} className= 'bg-[#fa6969] text-white text-center font-semibold text-lg  md:text-sm rounded-2xl md:py-4 py-6 px-5 md:w-[150px] ease-in-out duration-500 shadow-xl hover:shadow-2xl hover:scale-[1.1] hover:bg-white hover:text-[#fa6969]'>
        
      
          {txt}
        
    </Link>
  )
}

export default Button