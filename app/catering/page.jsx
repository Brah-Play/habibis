import React from 'react'
import Header from '../components/Header'
import CateringContainer from '../components/CateringContainer'
import List from '../components/List'

const page = () => {
  return (
    <>
    <Header 
    text={'CATERING SERVICES'} img={'/c.jpg'} color={'text-white'}/>
    <div>
      <div></div>
      <div className='flex flex-wrap gap-7'>
        <CateringContain  er >
          <List price={p} size={size}/>
          <List price={price} size={size}/>
          <List price={price} size={size}/>
          <List price={price} size={size}/>
          <List price={price} size={size}/>

        </CateringContainer>
        <CateringContainer>
        <List price={price} size={size}/>
          <List price={price} size={size}/>
          <List price={price} size={size}/>
          <List price={price} size={size}/>
          <List price={price} size={size}/>

        </CateringContainer>

      </div>
    </div>
    </>

  ) 
 
}

export default page