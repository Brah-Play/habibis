'use client'
import Link from "next/link";
import { useEffect, useState } from "react";

const Navbar =()=>{
    const[isScroll, setIscroll]= useState(false)
    useEffect(()=>{
        document.addEventListener('scroll',()=>{
            if(window.scrollY > 10){
                setIscroll(true)
            }else{
                setIscroll(false)
            }
            })
    },[])
return( 
<div className={isScroll?'fixed flex w-full bg-white shadow-2xl justify-between items-center md:pl-14 md:pr-14 p-4 bg':'fixed flex w-full bg-white justify-between items-center md:pl-14 md:pr-14 p-4 '}>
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
    <div className="menu"> 
    <div className="dash top open "></div>
    <div className="dash middle open "></div>
    <div className="dash down open "></div>
    </div>
   
    {/* <ul className="md:hidden">
        <li className= 'hover:text-red-600'><Link href={'/'}>Home</Link></li>
        <li className= 'hover:text-red-600'><Link href={'/about'}>About</Link></li>
        <li className= 'hover:text-red-600'><Link href={'/menu'}>Menu</Link></li>
        <li className= 'hover:text-red-600'><Link href={'/catering'}>Catering</Link></li>
        <li className= 'hover:text-red-600'><Link href={'/contact'}>Contact</Link></li>
    </ul> */}


</div>
) 
}

export default Navbar;