import React from 'react'
import Header from '../components/Header'
import MenuContainer from '../components/MenuContainer'
import PopUp from '../components/PopUp'

const page = () => {
  return (
    <>
      <Header text={'MENU'} img={'/gb.jpg'} color={'text-white'}/>
      <div className='flex flex-col items-center md:px-10 pb-24 pt-14 px-5'>

      <h1 className='uppercase font-semibold pb-2 text-3xl text-center md:text-5xl text-slate-700'>it&apos;s African & Healthy</h1>
      <h2 className='text-2xl capitalize text-slate-500 text-center pb-10'>
        experience the African taste
      </h2>
      <div className='flex flex-wrap justify-center gap-10'>
        <MenuContainer name={'Jollof Rice & Chicken'} price={100} image={'/jonch.jpg'}/>
        <MenuContainer name={'Jollof Rice & Fish'} price={100} image={'/jnf.jpg'}/>
        <MenuContainer name={'Asorted Waakye'} price={100} image={'/w.jpg'}/>
        <MenuContainer name={'Rice & Stew'} price={100} image={'/rice.jpg'}/>
        <MenuContainer name={'Beans & Fried Plantain'} price={100} image={'/gb.jpg'}/>
        <MenuContainer name={'Banku & Okro'} price={100} image={'/bno.jpg'}/>
        <MenuContainer name={'Banku & Pepper with Tilapia'} price={100} image={'/bnp.jpg'}/>
        <MenuContainer name={'Fufu & Chicken'} price={100} image={'/fnc.jpg'}/>
        <MenuContainer name={'Fufu & Meat'} price={100} image={'/fnm.jpg'}/>
        <MenuContainer name={'Kelewele'} price={100} image={'/kel.jpg'}/>
        <MenuContainer name={'Rice Balls with Peanut Soup '} price={100} image={'/emo.jpg'}/>
        <MenuContainer name={'Palm Nut Soup'} price={100} image={'/palm.jpg'}/>
        <MenuContainer name={'Kooko'} price={100} image={'/kooko.jpg'}/>
        <MenuContainer name={'Kooko & Pinkaaso'} price={100} image={'/konp.jpg'}/>
        <MenuContainer name={'Kooko & Koose'} price={100} image={'/kok.jpg'}/>
        <MenuContainer name={'Koose'} price={100} image={'/koose.jpg'}/>
        <MenuContainer name={'Maasa'} price={100} image={'/maasa.jpg'}/>
        <MenuContainer name={'Meat Pie'} price={100} image={'/pie.jpg'}/>
        <MenuContainer name={'Tuo Zaafi'} price={100} image={'/tz.jpg'}/>
        <MenuContainer name={'Chips'} price={100} image={'/chips.jpg'}/>
        <MenuContainer name={'Shito'} price={100} image={'/shito.jpg'}/>
        <MenuContainer name={'Nkotomire Stew'} price={100} image={'/nks.jpg'}/>
        <MenuContainer name={'Pie & Bofloat'} price={100} image={'/pnb.jpg'}/>
        <MenuContainer name={'Tomato Stew'} price={100} image={'/ste.jpg'}/>
      <PopUp/>

      </div>
      </div>

    </>
  )
}

export default page