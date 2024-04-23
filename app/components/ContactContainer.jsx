import Link from 'next/link'
import React from 'react'

const ContactContainer = ({text,icon,info,url}) => {
  return (
    <div>
    <Link href={url} target='_blank' className='flex flex-col gap-5 items-center border shadow-xl w-[300px] p-7 rounded-xl bg-slate-100 hover:shadow-2xl'>
        <h1 className='text-xl text-slate-700 font-thin'>{text}</h1>
        <div className=''>{icon}</div>
        <h1 className='text-xl text-slate-700 font-thin'>{info}</h1> 
    </Link>
    </div>
  )
}

export default ContactContainer