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
      <div></div>
      <div className='flex flex-wrap gap-7'>
        <CateringContainer food={'Jollof'}>
          <List size={'Small Tray'}   price={'50'}/>
          <List size={'Medium Tray'}  price={'70'}/>
          <List size={'Larger Tray'}   price={'100'}/>
          <List size={'Small Cooler'} price={'300'}/>
          <List size={'Large Cooler'} price={'500'}/>

        </CateringContainer>

        <CateringContainer>
        <List size={'Small Tray'}   price={'50'}/>
          <List size={'Medium Tray'}  price={'70'}/>
          <List size={'Large Tray'}   price={'100'}/>
          <List size={'Small Cooler'} price={'300'}/>
          <List size={'Large Cooler'} price={'500'}/>

        </CateringContainer>

      </div>
    </div>
    </>

  ) 
 
}

export default page