import React, { createContext, useState } from 'react'

const Mycontext= createContext()
const context = () => {
    const[isOpen,setIsopen]=useState(false)

  return (
    <Mycontext.Provider value={{
        isOpen,
        setIsopen
    }}>

    </Mycontext.Provider>
  )
}

export default context