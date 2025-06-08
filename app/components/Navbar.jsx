'use client'
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { useMycontext } from "../context";
import { usePathname } from "next/navigation";
import Image from "next/image";

const Navbar =()=>{
    const[isScroll, setIscroll]= useState(false)
    const{isOpen,setIsopen}= useMycontext()
    const pathName= usePathname()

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
return (
  <>
    <div
      className={
        isScroll
          ? "fixed flex w-full bg-white z-50 shadow-2xl justify-between items-center md:px-14 md:py-4  py-5 p-4 bg"
          : "z-50 fixed flex w-full bg-white justify-between items-center md:px-14 md:py-4 py-5 p-4 "
      }
    >
      <div className="flex gap-4 items-center">
        <Image
          className="rounded-2xl"
          src={"/logo.jpg"}
          width={50}
          height={50}
          alt="image"
        />
        <h1 className="text-xl text-black font-bold font-mono">
          Hawa&apos;s GH Kitchen
        </h1>
      </div>
      <ul className="hidden md:flex justify-between items-center gap-10 font-medium ">
        <li className="hover:text-red-600 uppercase">
          <Link className={pathName === "/" ? "text-[#fa6969]" : ""} href={"/"}>
            Home
          </Link>
        </li>
        <li className="hover:text-red-600 uppercase">
          <Link
            className={pathName === "/about" ? "text-[#fa6969]" : ""}
            href={"/about"}
          >
            About
          </Link>
        </li>
        <li className="hover:text-red-600 uppercase">
          <Link
            className={pathName === "/menu" ? "text-[#fa6969]" : ""}
            href={"/menu"}
          >
            Menu
          </Link>
        </li>
        <li className="hover:text-red-600 uppercase">
          <Link
            className={pathName === "/catering" ? "text-[#fa6969]" : ""}
            href={"/catering"}
          >
            Catering
          </Link>
        </li>
        <li className="hover:text-red-600 uppercase">
          <Link
            className={pathName === "/contact" ? "text-[#fa6969]" : ""}
            href={"/contact"}
          >
            Contact
          </Link>
        </li>
      </ul>
      <div
        className={
          isOpen
            ? "menu open md:hidden pb-4 cursor-pointer"
            : "menu md:hidden pb-4 cursor-pointer"
        }
        onClick={handleIsopen}
      >
        <div className="dash top "></div>
        <div className="dash middle "></div>
        <div className="dash down "></div>
      </div>
    </div>
    <div
      className={
        isOpen
          ? " open-nav bg-slate-200  z-50 p-10 md:hidden"
          : "Rnav  bg-slate-200  z-50 p-10 md:hidden"
      }
      onClick={() => {
        setIsopen(false);
      }}
    >
      <ul className=" text-xl flex flex-col gap-4 bg-slate-200 relative left-28 bottom-10 p-10 pb-20 rounded-bl-xl shadow-2xl ">
        <li className="hover:text-red-600 uppercase">
          <Link
            className={pathName === "/" ? "text-[#fa6969]" : ""}
            href={"/"}
            onClick={() => {
              setIsopen(false);
            }}
          >
            Home
          </Link>
        </li>
        <li className="hover:text-red-600 uppercase">
          <Link
            className={pathName === "/about" ? "text-[#fa6969]" : ""}
            href={"/about"}
            onClick={() => {
              setIsopen(false);
            }}
          >
            About
          </Link>
        </li>
        <li className="hover:text-red-600 uppercase">
          <Link
            className={pathName === "/menu" ? "text-[#fa6969]" : ""}
            href={"/menu"}
            onClick={() => {
              setIsopen(false);
            }}
          >
            Menu
          </Link>
        </li>
        <li className="hover:text-red-600 uppercase">
          <Link
            className={pathName === "/catering" ? "text-[#fa6969]" : ""}
            href={"/catering"}
            onClick={() => {
              setIsopen(false);
            }}
          >
            Catering
          </Link>
        </li>
        <li className="hover:text-red-600 uppercase">
          <Link
            className={pathName === "/contact" ? "text-[#fa6969]" : ""}
            href={"/contact"}
            onClick={() => {
              setIsopen(false);
            }}
          >
            Contact
          </Link>
        </li>
      </ul>
    </div>
  </>
); 
}

export default Navbar;