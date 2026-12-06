'use client'

import { AppProgressBar as ProgressBar } from "next-nprogress-bar"

const Provider = ({children})=> {
    return (
        <>
        <ProgressBar
            color="#c84e46"
            height="3px"
            delay={120}
            startPosition={0.08}
            shallowRouting
            options={
                {
                    showSpinner: false,
                    trickleSpeed: 180,
                }
            }
        
        />
        {children}
        </>
    )
}
export default Provider
