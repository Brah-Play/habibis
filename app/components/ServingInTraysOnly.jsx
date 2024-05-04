'use client'
import React from 'react'
import Button from './Button'
import { usePathname } from 'next/navigation'

const ServingInTraysOnly = () => {
    const pathname = usePathname()
  return (
    <div className='flex items-center justify-center flex-col gap-2 '>
        <h1 className='text-xl text-slate-700 bg-slate-50 rounded-full p-2 px-5 tracking-wider animate-pulse'>Now Serving in Trays Only</h1>
        <div className='flex gap-5'>
            {
                pathname !=='/catering' &&
             <Button txt={'Order Now'} url={'/catering'}/>
            }
            <Button txt={'View Tray Sizes'} url={'#tray'}/>
         
        </div>
    </div>
  )
}

export default ServingInTraysOnly