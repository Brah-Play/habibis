import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <>
    <footer className='w-full bg-[#fa6969] h-[40vh] flex justify-between py-10 px-20'>
        <section>
            <div>
                logo
            </div>
           
            
        </section>
        <section>
        <div>
                search
            </div>
            <div>
                socials
            </div>
            <div>
                copyrights
            </div>
        </section>
        <section className='navigation'>
            <div className='flex flex-col gap-2'>
                <h3 className='font-bold text-white text-2xl'>Quick link</h3>
                <ul className='flex flex-col gap-2'>
                    <li className= 'hover:text-slate-400 text-white text-[1.2rem]'><Link href={'/'}>Home</Link></li>
                    <li className= 'hover:text-slate-400 text-white text-[1.2rem]'><Link href={'/about'}>About</Link></li>
                    <li className= 'hover:text-slate-400 text-white text-[1.2rem]'><Link href={'/menu'}>Menu</Link></li>
                    <li className= 'hover:text-slate-400 text-white text-[1.2rem]'><Link href={'/catering'}>Catering</Link></li>
                    <li className= 'hover:text-slate-400 text-white text-[1.2rem]'><Link href={'/contact'}>Contact</Link></li>
                </ul>
            </div>
        </section>
        <section>
            contact info 
        </section>
    </footer>
    </>
  )
}

export default Footer