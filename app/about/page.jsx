import React from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import Image from 'next/image'

const page = () => {
  return (
    <>
      <div>
        <Header text={'ABOUT US'}img={'/w.jpg'} color={'text-white'}/>
      </div>
      <section className='flex flex-col md:flex-row md:px-16 px-7 justify-center gap-16 py-16 '>
      <section className='md:w-[50%] text-center flex flex-col gap-4 items-center'>
        <div className='flex flex-col gap-2'>
          <h1 className='text-5xl uppercase text-slate-700'>Welcome</h1>
          <h2 className='text-lg text-slate-400'>Who We Are</h2>
        </div>
        <p className='text-slate-600 text-xl md:text-[1em]'>The cook, combines her passion for protein chemistry and food science to create appetizing foods that please everyone&apos;s palate. Here, we use simple natural African spices and ingredients to elevate our cooking. Ghanaian cooking is slow with lots of patience and love, and that&apos;s what we bring to our table so enjoy and let us know how we did. </p>
        <div className='animate-bounce md:pt-5 pt-7'>
          <Button txt={'ORDER NOW'} url={'/menu'}/>
    
      </div>


      </section>
      <section className='md:w-[50%]'>
        <h1 className='flex text-center justify-center px-9 text-4xl'>TRAY SIZES</h1>
        <div className='flex flex-wrap gap-5 pt-16'>

          <Image
          src={'/tra.jpg'}
          width={'250'}
          height={'400'}
          alt='image'
          className='rounded-2xl'/>

          <Image
          src={'/tray.jpg'}
          width={'250'}
          height={'400'}
          alt='image'
          className='rounded-2xl'/>

          <Image
          src={'/t.jpg'}
          width={'250'}
          height={'400'}
          alt='image'
          className='rounded-2xl'/>
    
        <Image
          src={'/tr.jpg'}
          width={'250'}
          height={'400'}
          alt='image'
          className='rounded-2xl'/>

      </div>
        
      </section>
      
      </section>
    </>
  )
}

export default page