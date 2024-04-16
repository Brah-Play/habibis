'use client'
import React, { createContext, useContext, useState } from 'react'

const Mycontext= createContext()
export const Context = ({children}) => {
    const [isOpen,setIsopen]=useState(false)

  return (
    <Mycontext.Provider value={{
        isOpen,
        setIsopen
    }}>
        {children}
    </Mycontext.Provider>
  )
}

export const useMycontext = ()=>useContext(Mycontext)