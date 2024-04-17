import Image from 'next/image'
import React from 'react'
import Button from './Button'

const MenuContainer = () => {
  return (
    <div className='flex flex-col items-center bg-slate-200 rounded-xl w-[300px]'>
        <div>
            <Image
            src={'/rice.jpg'}
            width={100}
            height={100}
            alt='food'/>
        </div>
        <div>
        <h2>Assorted Waakye</h2>
        <h2>Price</h2>

        </div>
        <div>
            <Button txt={'Order'}/>
        </div>
    </div>
  )
}

export default MenuContainer