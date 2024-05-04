'use client'
import React from 'react'
import Button from './Button'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const TraySizes = () => {
    const pathname = usePathname()
  return (
    <div id='tray' className='flex flex-col gap-1 items-center text-center justify-center pt-28 md:pt-16'>
    <h1 className='text-3xl text-slate-500 tracking-widest font-semibold'>Available Tray Size</h1>
    <div className='flex flex-wrap gap-5 justify-center items-center'>
    <Image
     src={'/t.jpg'}
     width={350}
     height={150}
     alt='image'
     className='rounded-2xl w-[250px] h-[250px] hidden md:block'/>
       <Image
      src={'/tray.jpg'}
      width={'250'}
      height={'400'}
      alt='image'
      className='rounded-2xl w-[250px] h-[250px]'
      />
       <Image
      src={'/tra.jpg'}
      width={'250'}
      height={'400'}
      alt='image'
      className='rounded-2xl w-[250px] h-[250px] hidden md:block'
      />
   <div className=' md:hidden py-5 flex flex-col md:flex-row items-center gap-5 text-center justify-center'>
      <p className='text-lg w-[250px] bg-slate-100 py-2 px-4 rounded-2xl tracking-wider text-slate-600 font-medium text-center '><span className='font-semibold'>Small: </span>12 3/4 x 6 7/8</p>
      <p className='text-lg w-[250px] bg-slate-100 py-2 px-4 rounded-2xl tracking-wider text-slate-600 font-medium text-center '><span className='font-semibold'> Medium: </span>12 3/4 x 10 3/8</p>
      <p className='text-lg w-[250px] bg-slate-100 py-2 px-4 rounded-2xl tracking-wider text-slate-600 font-medium text-center '><span className='font-semibold'>Large: </span>20 3/4 x 12 3/4  </p>
    </div> 
      

    </div>
    <div className='hidden  py-5 md:flex flex-col md:flex-row items-center gap-5 text-center justify-center'>
      <p className='text-lg w-[250px] bg-slate-100 py-2 px-4 rounded-2xl tracking-wider text-slate-600 font-medium text-center '><span className='font-semibold'>Small: </span>12 3/4 x 6 7/8</p>
      <p className='text-lg w-[250px] bg-slate-100 py-2 px-4 rounded-2xl tracking-wider text-slate-600 font-medium text-center '><span className='font-semibold'> Medium: </span>12 3/4 x 10 3/8</p>
      <p className='text-lg w-[250px] bg-slate-100 py-2 px-4 rounded-2xl tracking-wider text-slate-600 font-medium text-center '><span className='font-semibold'>Large: </span>20 3/4 x 12 3/4  </p>
    </div> 
    {
        pathname !== '/catering' &&
        <div className='animate-bounce pt-2'>
        <Button url={'/catering'} txt={'Order Now'}/>
        </div>
    }
    
  </div>
  )
}

export default TraySizes