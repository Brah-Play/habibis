import Image from 'next/image'
import React from 'react'
import List from './List'

const CateringContainer = ({size,price,url,food,Children}) => {
  return (
    <div className='flex items-center gap-4 border rounded-3xl w-[570px] p-5 bg-slate-100'>
        <div>
            <Image
            src={'/waakye.jpg'}
            width={300}
            height={300}
            alt='image'
            className='rounded-2xl'/>
            <h1 className='text-center text-xl pt-5 text-slate-600 font-semibold'>{food}</h1>
        </div>
        <div className='flex flex-col gap-4 items-center'>
         {children}
        </div>

    </div>
  )
}

export default CateringContainer