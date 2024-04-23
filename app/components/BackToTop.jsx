'use client'

import React from 'react'
import { FaAngleDoubleUp } from 'react-icons/fa'
import { FaAngleUp } from 'react-icons/fa6'
import useScroll from './Scroll'

const BackToTop = () => {
    const [top,setTop,Scrollup]= useScroll()
  return (
    <>
    { top &&
    <div className='fixed right-2 md:right-1 bottom-7 rounded-lg z-50 bg-[#f53b3b] cursor-pointer h-[40px] w-[40px] flex items-center justify-center hover:bg-red-700' onClick={Scrollup}
    >
        <FaAngleUp className='text-3xl text-slate-300 '/>

    </div>

    }
    </>
  )
}

export default BackToTop