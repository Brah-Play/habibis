import React from 'react'
import Header from '../components/Header'
import MenuContainer from '../components/MenuContainer'

const page = () => {
  return (
    <>
      <Header text={'MENU'} img={'/GB.JPG'} color={'text-white'}/>
      <div className='flex flex-col items-center md:px-10 pb-24 pt-14 px-5'>

      <h1 className='uppercase font-semibold pb-2 text-3xl text-center md:text-5xl text-slate-700'>it&apos;s African & Healthy</h1>
      <h2 className='text-2xl capitalize text-slate-500 text-center pb-10'>
        experience the African taste
      </h2>
      <div className='flex flex-wrap justify-center gap-10'>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
        <MenuContainer name={'Jollof Rice'} price={100} image={''}/>
      </div>
      </div>

    </>
  )
}

export default page