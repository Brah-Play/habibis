import Image from 'next/image'
import React from 'react'
import List from './List'

const CateringContainer = ({size,price,url,food,children}) => {
  return (
    <div className='flex items-center flex-col md:flex-row gap-5 border rounded-3xl md:w-[580px] w-full md:p-5 bg-slate-100'>
        <div className='md:w-[200px] w-full'>
            <Image
            src={'/waakye.jpg'}
            width={300}
            height={300}
            alt='image'
            className='w-full rounded-2xl'/>
            <h1 className='text-center text-xl pt-5 text-slate-600 font-semibold'>{food}</h1>
        </div>
        <div className='flex flex-col gap-5 items-center md:w-[500px]'>
         {children}
        </div>

    </div>
  )
}

export default CateringContainer