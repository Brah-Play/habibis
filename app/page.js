import Button from "./components/Button";
import { GoArrowRight } from "react-icons/go";
import {GiClockwork}from 'react-icons/gi'
import Image from "next/image";
import PopUp from "./components/PopUp";


export default function Home() {
  return (
    <main className= ' md:px-10 px-5 pb-14 md:pt-20 pt-24 flex items-center justify-center' >
      <section className='md:block flex text-center md:text-start items-center flex-col md:w-[60%]'>

      <div className= 'textContainer flex gap-4 items-center'>
        <div className= 'hidden md:block line'></div>
        <div className= 'flex flex-col gap-2'>
          <h1 className= 'text-3xl font-bold hidden md:block text-slate-600'>Experience The Taste Of</h1>
          <h1 className= 'text-4xl font-bold hidden md:block text-slate-600'>Ghana</h1>
          <h1 className="text-3xl font-bold md:hidden text-center text-slate-600'">Experience The Taste Of Ghana</h1>
        <p className= 'md:text-xl text-2xl text-center md:w-80 md:text-left text-slate-800'>Bringing you the authentic Ghanaian Zongo style of cooking</p>
        <div className=" px-7 md:hidden flex flex-col items-center w-full rotate-90">
          <Image
            className="rounded-2xl"
            src={'/w.jpg'} 
            width={350}
            height={200}
            alt="image"
          />
        </div>
        <p className= 'md:text-sm text-xl md:w-96 text-center md:text-justify text-slate-500'>Discover the rich flavors of Ghana with our authentic Zongo-style cooking. Experience the unique blend of flavors and spices that define Ghanaian cuisine, transporting you to the heart of this vibrant culture with every bite.</p>
        </div>
      </div>
      
      <div className= 'btnContainer pt-7 flex gap-7 '>
      <div className= 'hidden md:block line-1'></div>
          <Button txt= {'View Menu'} url={'/menu'}/>
          <Button txt= {'Catering Services'} url={'/catering'}/>

      </div>
      <div className= ' py-5 flex gap-7 '>
      <div className= 'hidden md:block line-2'></div>
      <div>
        <h3 className= 'text-xl font-bold text-slate-600'>Working Hours</h3>
        <p className= 'text-md font-bold text-slate-600'>8:00am - 11:00pm</p>
        </div>
        <div>
        <GiClockwork className= 'w-14 h-10 mt-2 text-[#fa6969] animate-bounce'/>
        </div>

      
        <div>
        
        </div>
      
      </div>
      </section>

      <section className= 'hidden md:block imgContainer w-[35%]'>
        
        <div className=" rotate-90 "> 
          <Image
            className="rounded-2xl"
            src={'/w.jpg'} 
            width={500}
            height={500}
            alt="image"
          />
        </div>
      </section>
  

    </main>
  );
}
