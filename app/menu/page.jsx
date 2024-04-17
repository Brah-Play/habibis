import React from 'react'
import Header from '../components/Header'
import MenuContainer from '../components/MenuContainer'

const page = () => {
  return (
    <>
      <Header text={'MENU'} img={'/GB.JPG'}/>
      <h1>it's African & Healthy</h1>
      <div>
        Types
      </div>
      <div>
        <MenuContainer/>
      </div>
    </>
  )
}

export default page