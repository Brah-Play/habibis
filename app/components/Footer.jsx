import Link from 'next/link'
import React from 'react'
import Search from './Search'
import Socials from './Socials'
import { FaPhone,FaLocationArrow,FaMailBulk} from 'react-icons/fa'


const Footer = () => {
    const year= new Date().getFullYear()
  return (
    <>
    <footer className='w-full bg-[#fa6969] md:h-72 md:flex-row flex-col flex justify-between py-10 px-20'>
        <section className='pb-5'>
            <div>
                logo
            </div>
           
            
        </section>
        <section className='pt-5 md:pt-0 flex flex-col gap-4'>
           <h3 className='font-semibold text-black text-2xl'>Quick Search</h3> 
        <div>
                <Search/>
            </div>
            <div>
                <Socials/>
            </div>
            <div className='text-lg'>
                &copy;<span>{year} | All rights reserved</span>
            </div>
        </section>
        <section className='pt-5 md:0 navigation'>
            <div className='flex flex-col gap-1'>
                <h3 className='font-semibold text-black text-2xl'>Quick link</h3>
                <ul className='flex flex-col gap-1'>
                    <li className= 'hover:text-slate-400 text-white text-[1.1rem]'><Link href={'/'}>Home</Link></li>
                    <li className= 'hover:text-slate-400 text-white text-[1.1rem]'><Link href={'/about'}>About</Link></li>
                    <li className= 'hover:text-slate-400 text-white text-[1.1rem]'><Link href={'/menu'}>Menu</Link></li>
                    <li className= 'hover:text-slate-400 text-white text-[1.1rem]'><Link href={'/catering'}>Catering</Link></li>
                    <li className= 'hover:text-slate-400 text-white text-[1.1rem]'><Link href={'/contact'}>Contact</Link></li>
                </ul>
            </div>
        </section>
        <section className='pt-5 md:pt-0 flex flex-col gap-1'>
        <h3 className='font-semibold text-black text-2xl'>Contact Info</h3>
        <div className='flex flex-col gap-2'>
             <div className='flex items-center text-white gap-2'><FaLocationArrow/><Link href={'https://www.google.com/search?q=41+Brybeck+cresent%2CKitchener+Ontario+N2M+2C5&rlz=1C1CHBD_enGH1100GH1103&oq=41+Brybeck+cresent%2CKitchener+Ontario+N2M+2C5&gs_lcrp=EgZjaHJvbWUqBggAEEUYOzIGCAAQRRg70gEIMTg5MGowajeoAgCwAgA&sourceid=chrome&ie=UTF-8'} target='_blank'>41 Brybeck cresent,Kitchener Ontario N2M 2C5</Link> </div>
             <div className='flex items-center text-white gap-2'><FaPhone/><Link href={'tel:+1(519)725-4996'}>+1(519)725-4996</Link> </div>
             <div className='flex items-center text-white gap-2'>
                <FaMailBulk/><Link href={'mailto:Hawagyamfi@gmail.com'}>Hawagyamfi@gmail.com</Link>
             </div>
        </div>
        </section>
    </footer>
    <div className='text-center p-4 bg-black flex flex-col items-center'>
        <span className='text-slate-300 text-md'>Website Created By</span>
        <Link href={'https://wa.me/+233548568857'} target='_blank' className='text-lg text-[#fa6969] font-medium' >
        GYABAAH IBRAHIM(+233548568857)</Link>
    </div>
    </>
  )
}

export default Footer