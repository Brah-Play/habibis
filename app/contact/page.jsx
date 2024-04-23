'use client'
import React from 'react'
import ContactContainer from '../components/ContactContainer'
import Header from '../components/Header'
import { FaMailBulk, FaPhoneSquare } from 'react-icons/fa'
import { FaWhatsapp } from 'react-icons/fa6'
import Map from '../components/Map'

const page = () => {
  return (
    <>
    <Header text={'CONTACT US'} color={'text-white'} img={'/tz.jpg'}/>
    <div className='py-24 px-10 flex md:flex-row flex-col items-center justify-center gap-16'>
      <ContactContainer url={'tel:+1(519)725-4996'} text={'Call Us ON'} icon={<FaPhoneSquare className='text-[#fa6969] text-3xl'/>} info={'+1 (519) 725-4996'}/>
      <ContactContainer url={'mailto:Hawagyamfi@gmail.com'} text={'Mail Us On'} icon={<FaMailBulk className='text-[#fa6969] text-3xl'/>} info={'Hawagyamfi@gmail.com'}/>
      <ContactContainer url={'https://wa.me/+15197254996'} text={'Whatsapp Us On'} icon={<FaWhatsapp className='text-[#fa6969] text-3xl'/>} info={'+1 (519) 725-4996'}/>
    </div>
    <div className='flex items-center justify-center py-10'>
    <Map/>
    </div>
    </>
  )
}

export default page