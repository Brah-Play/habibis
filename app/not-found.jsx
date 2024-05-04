'use client'
import React from 'react'
import Button from './components/Button'

const notFound = () => {
  return (
    <div className=' text-center bg-slate-200 pb-24 flex flex-col items-center justify-center gap-5'>
        <h2 className='text-4xl pt-48 text-slate-500'>Page Not found error ☹️</h2>
        <h2 className='text-4xl pt-2 text-slate-500'>Page does not exist</h2>
        <Button txt={'Try Again'} url={'/'}/>
    </div>
  )
}

export default notFound