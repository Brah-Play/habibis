import React from 'react'
import Header from '../components/Header'
import CateringContainer from '../components/CateringContainer'
import List from '../components/List'

const page = () => {
  return (
    <>
    <Header 
    text={'CATERING SERVICES'} img={'/c.jpg'} color={'text-white'}/>
    <div className='flex flex-col items-center px-5 pt-14 pb-24'>
      <div>
      <h1 className='uppercase font-semibold pb-2 text-3xl text-center md:text-5xl text-slate-700'>it&apos;s African & Healthy</h1>
      <h2 className='text-2xl capitalize text-slate-500 text-center pb-10'>
        experience the African taste
      </h2>
      </div>
      <div className='flex flex-wrap justify-center gap-10'>
        <CateringContainer food={'Jollof & Chicken'} url={'/jnc.jpg'}>
          <List size={'Small Tray'}   price={'50'} url={''}/>
          <List size={'Medium Tray'}  price={'70'} url={''}/>
          <List size={'Larger Tray'}   price={'100'} url={''}/>
          <List size={'Small Cooler'} price={'300'} url={''}/>
          <List size={'Large Cooler'} price={'500'} url={''}/>

        </CateringContainer>

        <CateringContainer food={'Jollof & Fish'} url={'/jnm.jpg'}>
        <List size={'Small Tray'}   price={'50'} url={''}/>
          <List size={'Medium Tray'}  price={'70'} url={''}/>
          <List size={'Large Tray'}   price={'100'} url={''}/>
          <List size={'Small Cooler'} price={'300'} url={''}/>
          <List size={'Large Cooler'} price={'500'} url={''}/>

        </CateringContainer>

        <CateringContainer food={'Waakye'} url={'/wakc.jpg'}>
        <List size={'Small Tray'}   price={'50'} url={''}/>
          <List size={'Medium Tray'}  price={'70'} url={''}/>
          <List size={'Large Tray'}   price={'100'} url={''}/>
          <List size={'Small Cooler'} price={'300'} url={''}/>
          <List size={'Large Cooler'} price={'500'} url={''}/>

        </CateringContainer>

        <CateringContainer food={'Kooko'} url={'/konp.jpg'}>
        <List size={'Small Tray'}   price={'50'} url={''}/>
          <List size={'Medium Tray'}  price={'70'} url={''}/>
          <List size={'Large Tray'}   price={'100'} url={''}/>
          <List size={'Small Cooler'} price={'300'} url={''}/>
          <List size={'Large Cooler'} price={'500'} url={''}/>

        </CateringContainer>

        <CateringContainer food={'Rice & Stew'} url={'/rice.jpg'}>
        <List size={'Small Tray'}   price={'50'} url={''}/>
          <List size={'Medium Tray'}  price={'70'} url={''}/>
          <List size={'Large Tray'}   price={'100'} url={''}/>
          <List size={'Small Cooler'} price={'300'} url={''}/>
          <List size={'Large Cooler'} price={'500'} url={''}/>

        </CateringContainer>

        <CateringContainer food={'Fufu'} url={'/fnm.jpg'}>
        <List size={'Small Tray'}   price={'50'} url={''}/>
          <List size={'Medium Tray'}  price={'70'} url={''}/>
          <List size={'Large Tray'}   price={'100'} url={''}/>
          <List size={'Small Cooler'} price={'300'} url={''}/>
          <List size={'Large Cooler'} price={'500'} url={''}/>

        </CateringContainer>

        <CateringContainer food={'Banku'} url={'/bnp.jpg'}>
        <List size={'Small Tray'}   price={'50'} url={''}/>
          <List size={'Medium Tray'}  price={'70'} url={''}/>
          <List size={'Large Tray'}   price={'100'} url={''}/>
          <List size={'Small Cooler'} price={'300'} url={''}/>
          <List size={'Large Cooler'} price={'500'} url={''}/>

        </CateringContainer>


        <CateringContainer food={'Beans & Fried Plantain'} url={'/gb.jpg'}>
        <List size={'Small Tray'}   price={'50'} url={''}/>
          <List size={'Medium Tray'}  price={'70'} url={''}/>
          <List size={'Large Tray'}   price={'100'} url={''}/>
          <List size={'Small Cooler'} price={'300'} url={''}/>
          <List size={'Large Cooler'} price={'500'} url={''}/>

        </CateringContainer>

        <CateringContainer food={'Tuo Zaafi'} url={'/tz.jpg'}>
        <List size={'Small Tray'}   price={'50'} url={''}/>
          <List size={'Medium Tray'}  price={'70'} url={''}/>
          <List size={'Large Tray'}   price={'100'} url={''}/>
          <List size={'Small Cooler'} price={'300'} url={''}/>
          <List size={'Large Cooler'} price={'500'} url={''}/>

        </CateringContainer>

        <CateringContainer food={'Pastries'} url={'/pbnc.jpg'}>
        <List size={'Small Tray'}   price={'50'} url={''}/>
          <List size={'Medium Tray'}  price={'70'} url={''}/>
          <List size={'Large Tray'}   price={'100'} url={''}/>
          <List size={'Small Cooler'} price={'300'} url={''}/>
          <List size={'Large Cooler'} price={'500'} url={''}/>

        </CateringContainer>

        <CateringContainer food={'Rice Balls'} url={'/emo.jpg'}>
        <List size={'Small Tray'}   price={'50'} url={''}/>
          <List size={'Medium Tray'}  price={'70'} url={''}/>
          <List size={'Large Tray'}   price={'100'} url={''}/>
          <List size={'Small Cooler'} price={'300'} url={''}/>
          <List size={'Large Cooler'} price={'500'} url={''}/>

        </CateringContainer>

        <CateringContainer food={'Kelewele'} url={'/kelewele.jpg'}>
        <List size={'Small Tray'}   price={'50'} url={''}/>
          <List size={'Medium Tray'}  price={'70'} url={''}/>
          <List size={'Large Tray'}   price={'100'} url={''}/>
          <List size={'Small Cooler'} price={'300'} url={''}/>
          <List size={'Large Cooler'} price={'500'} url={''}/>

        </CateringContainer>









      </div>
    </div>
    </>

  ) 
 
}

export default page