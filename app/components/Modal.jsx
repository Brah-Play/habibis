import React from 'react'
import PopUp from './PopUp'
import { FaTimesCircle } from 'react-icons/fa'

const Modal = ({handleClick}) => {
  return (
    <div className='fullscreen'>
    <PopUp/>
    <div className='absolute z-50 left-[90%] bottom-[90%] bg-white rounded-full shadow-2xl cursor-pointer hover:bg-slate-200' onClick={handleClick}>
      <FaTimesCircle className='text-slate-500 text-5xl '/>
  </div>
  </div>
  )
}

export default Modal