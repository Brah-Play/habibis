import Button from "./components/Button";
import { GoArrowRight } from "react-icons/go";
import {GiClockwork}from 'react-icons/gi'
import Image from "next/image";


export default function Home() {
  return (
    <main className= 'px-7 pb-14 pt-24 flex justify-center' >
      <section className='w-[50%]'>

      <div className= 'textContainer flex gap-4 items-center'>
        <div className= 'line'></div>
        <div className= 'flex flex-col gap-2'>
          <h1 className= 'text-3xl font-bold text-slate-600'>Experience The Taste Of</h1>
          <h1 className= 'text-4xl font-bold text-slate-600'>Ghana</h1>
        <p className= 'text-xl w-80 text-slate-800'>Bringing you the authentic Ghanaian Zongo style of cooking</p>
        <p className= 'text-sm w-96 text-justify text-slate-500'>Discover the rich flavors of Ghana with our authentic Zongo-style cooking. Experience the unique blend of flavors and spices that define Ghanaian cuisine, transporting you to the heart of this vibrant culture with every bite.</p>
        </div>
      </div>
      <div className= 'btnContainer pt-7 flex gap-7 '>
      <div className= 'line-1'></div>
          <Button txt= {'View Menu'} url={'/menu'}/>
          <Button txt= {'Catering Services'} url={'/catering'}/>

      </div>
      <div className= ' py-5 flex gap-7 '>
      <div className= 'line-2'></div>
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

      <section className= 'imgContainer w-[50%]'>
        {/* <div>
          <Image
            className="rounded-2xl"
            src={'/gobe.jpg'} 
            width={500}
            height={300}
            alt="image"
          />
        </div> */}
        <div>
          <Image
            className="rounded-2xl"
            src={'/rice and stew.jpg'} 
            width={500}
            height={200}
            alt="image"
          />
        </div>
        {/* <div>
          <Image
            className="rounded-full"
            src={'/food.png'} 
            width={200}
            height={200}
            alt="image"
          />
        </div> */}
      </section>
  

    </main>
  );
}
