import React from 'react'
import Button from './Button'
import { FaCartShopping } from 'react-icons/fa6'

const List = ({size,price,url}) => {
  return (
    <div>
        <div className='flex gap-6 items-center'>
            <h2>{size}</h2>
            <h2><span>CA&#36;</span>{price}</h2>
            <Button txt={'Order'} icon={<FaCartShopping/>} width={'80px'}/>
          </div>
    </div>
  )
}

export default List