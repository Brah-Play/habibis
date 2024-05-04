'use client'
import React, { useState } from 'react'
import {FaSearch} from 'react-icons/fa'
import { useRouter } from 'next/navigation'


const Search = () => {

  const [searchTerm, setSearchTerm] = useState('')
  const router = useRouter()
  const err = '/error'
  
  const handleSumit = (e)=>{
    e.preventDefault()
    if(!searchTerm) return
    if (searchTerm.trim() !== '') {
      router.push(`${encodeURIComponent('menu' || searchTerm).toLowerCase()}`);
    } 

    setSearchTerm('')
    

  }
  return (
    <form className='flex' onSubmit={handleSumit}>
    <div>
        <input 
        type= "text"
         placeholder='Search Food'
          value={searchTerm} 
          onChange={(e)=>setSearchTerm(e.target.value)}
          className='py-3 rounded-l-xl outline-none text-center px-3' 
         />
    </div>
    <button className='bg-slate-300 rounded-r-xl px-3 text-[#fa6969]'>
        <FaSearch/>
    </button>
    </form>
  )
}

export default Search