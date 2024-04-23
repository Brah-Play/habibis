'use client'
import React, { useEffect,useState } from 'react'

const Map = () => {
    const [size,setSize]= useState(0)
    useEffect(()=>{
        setSize(window.innerWidth)
        console.log(size)
    },[size])
  return (
    <div>
        {/* <iframe src='' width={size<=480?300:1180} height={500} style={{border:1}} allowFullScreen='true' loading='lazy' referrerPolicy='no-referrer-when-downgrade'>

        </iframe> */}

        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2896.7487182525097!2d-80.5159956!3d43.4449638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882bf445fe34ddbb%3A0x96a92f33d6f8e9f7!2s41%20Brybeck%20Crescent%2C%20Kitchener%2C%20ON%20N2M%202C5%2C%20Canada!5e0!3m2!1sen!2sgh!4v1713893773754!5m2!1sen!2sgh" width={size<=480?300:1180} height="450" style={{border:1}} allowfullscreen="true" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>
  )
}

export default Map