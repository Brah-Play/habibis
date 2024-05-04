import React from 'react'
import Header from '../components/Header'
import MenuContainer from '../components/MenuContainer'
import PopUp from '../components/PopUp'
import Image from 'next/image'
import ServingInTraysOnly from '../components/ServingInTraysOnly'
import Button from '../components/Button'
import TraySizes from '../components/TraySizes'

const page = () => {
  return (
    <>
      <Header text={'MENU'} img={'/gb.jpg'} color={'text-white'}/>
      <div className='flex flex-col items-center md:px-10 pb-24 pt-14 px-5'>

      <h1 className='uppercase font-semibold pb-2 text-3xl text-center md:text-5xl text-slate-700'>it&apos;s African & Healthy</h1>
      <h2 className='text-2xl capitalize text-slate-500 text-center pb-5'>
        experience the African taste
      </h2>
      <div className='pb-10'>

      <ServingInTraysOnly/>
      </div>
      <div className='flex flex-wrap justify-center gap-10'>
        <MenuContainer name={'Jollof Rice & Chicken'} price={''} image={'/jonch.jpg'}/>
        <MenuContainer name={'Jollof Rice & Fish'} price={''} image={'/jnf.jpg'}/>
        <MenuContainer name={'Asorted Waakye'} price={''} image={'/w.jpg'}/>
        <MenuContainer name={'Rice & Stew'} price={''} image={'/rice.jpg'}/>
        <MenuContainer name={'Beans & Fried Plantain'} price={''} image={'/gb.jpg'}/>
        <MenuContainer name={'Banku & Okro'} price={''} image={'/bno.jpg'}/>
        <MenuContainer name={'Banku & Pepper with Tilapia'} price={''} image={'/bnp.jpg'}/>
        <MenuContainer name={'Fufu & Chicken'} price={''} image={'/fnc.jpg'}/>
        <MenuContainer name={'Fufu & Meat'} price={''} image={'/fnm.jpg'}/>
        <MenuContainer name={'Kelewele'} price={''} image={'/kel.jpg'}/>
        <MenuContainer name={'Rice Balls with Peanut Soup '} price={''} image={'/emo.jpg'}/>
        <MenuContainer name={'Palm Nut Soup'} price={''} image={'/pal.jpg'}/>
        <MenuContainer name={'Kooko'} price={''} image={'/kooko.jpg'}/>
        <MenuContainer name={'Kooko & Pinkaaso'} price={''} image={'/konp.jpg'}/>
        <MenuContainer name={'Kooko & Koose'} price={''} image={'/kok.jpg'}/>
        <MenuContainer name={'Koose'} price={''} image={'/koose.jpg'}/>
        <MenuContainer name={'Maasa'} price={''} image={'/maasa.jpg'}/>
        <MenuContainer name={'Meat Pie'} price={''} image={'/pie.jpg'}/>
        <MenuContainer name={'Tuo Zaafi'} price={''} image={'/tz.jpg'}/>
        <MenuContainer name={'Chips'} price={''} image={'/chips.jpg'}/>
        <MenuContainer name={'Shito'} price={''} image={'/shito.jpg'}/>
        <MenuContainer name={'Nkotomire Stew'} price={''} image={'/nks.jpg'}/>
        <MenuContainer name={'Pie & Bofloat'} price={''} image={'/pnb.jpg'}/>
        <MenuContainer name={'Tomato Stew'} price={''} image={'/ste.jpg'}/>
      

      </div>

        <TraySizes/>
      </div>

    </>
  )
}

export default page