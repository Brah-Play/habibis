'use client'
const { useState, useEffect } = require("react")


const useScroll = ()=> {
    const [backtotop,setBacktoTop]= useState(false)
    useEffect(()=>{
        window.addEventListener('scroll',()=>{
            if(window.scrollY>100){
                setBacktoTop(!backtotop)
            }else{
                setBacktoTop(backtotop)
            }
        })
    },[])

    const scrollUp = ()=>{
        window.scroll({
            top:0,
            behavior:"smooth"
        })
    }
    return [backtotop,setBacktoTop,scrollUp]
}

export default useScroll