'use client'
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { useMycontext } from "../context";

const Navbar =()=>{
    const[isScroll, setIscroll]= useState(false)
    // const[isOpen,setIsopen]=useState(false)
    // const {isOpen,setIsopen} =useContext(context)
    const{isOpen,setIsopen}= useMycontext()

    function handleIsopen(){
        setIsopen(!isOpen)
    }
    useEffect(()=>{
        document.addEventListener('scroll',()=>{
            if(window.scrollY > 10){
                setIscroll(true)
            }else{
                setIscroll(false)
            }
            })
    },[])
return( <>
<div className={isScroll?'fixed flex w-full bg-white z-50 shadow-2xl justify-between items-center md:pl-14 md:pr-14 p-4 bg':'z-50 fixed flex w-full bg-white justify-between items-center md:pl-14 md:pr-14 p-4 '}>
    <div>
        <h1 className= 'text-xl text-black font-bold'>Habibis</h1>
    </div>
    <ul className='hidden md:flex justify-between items-center gap-10 font-medium'>
        <li className= 'hover:text-red-600'><Link href={'/'}>Home</Link></li>
        <li className= 'hover:text-red-600'><Link href={'/about'}>About</Link></li>
        <li className= 'hover:text-red-600'><Link href={'/menu'}>Menu</Link></li>
        <li className= 'hover:text-red-600'><Link href={'/catering'}>Catering</Link></li>
        <li className= 'hover:text-red-600'><Link href={'/contact'}>Contact</Link></li>
    </ul>
    <div className={isOpen?"menu open md:hidden pb-4 cursor-pointer":'menu md:hidden pb-4 cursor-pointer'}onClick={
        handleIsopen
    }> 
    <div className="dash top "></div>
    <div className="dash middle "></div>
    <div className="dash down "></div>
    </div>
</div>
<div className={isOpen?" open-nav bg-slate-200  z-50 p-10 md:hidden" :'Rnav  bg-slate-200  z-50 p-10 md:hidden'} onClick={()=>{setIsopen(false)}}>
    <ul className=" text-2xl flex flex-col gap-4 bg-slate-200 relative left-28 bottom-10 p-10 pb-20 rounded-bl-xl shadow-2xl ">
        <li className= 'hover:text-red-600'><Link href={'/'}onClick={()=>{setIsopen(false)}}>Home</Link></li>
        <li className= 'hover:text-red-600'><Link href={'/about'}onClick={()=>{setIsopen(false)}}>About</Link></li>
        <li className= 'hover:text-red-600'><Link href={'/menu'}onClick={()=>{setIsopen(false)}}>Menu</Link></li>
        <li className= 'hover:text-red-600'><Link href={'/catering'}onClick={()=>{setIsopen(false)}}>Catering</Link></li>
        <li className= 'hover:text-red-600'><Link href={'/contact'}onClick={()=>{setIsopen(false)}}>Contact</Link></li>
    </ul>

    </div> 
</>
) 
}

export default Navbar;