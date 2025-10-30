import React from 'react'
import { motion } from "framer-motion"

function Marquee() {
  
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.4"  className='w-full rounded-tl-3xl rounded-tr-3xl py-20 bg-green-950'> 
      <div className='text border-t-2 border-b-2 border-zinc-300 flex  overflow-hidden'>
        <motion.h1 initial={{x: "0"}} animate={{x: "-100%"}} transition={{repeat: Infinity, ease:"linear", duration: 6}}
         className='text-[10vw] whitespace-nowrap leading-none pt-4 font-semibold pr-20 uppercase'>
          We are ochi
        </motion.h1>
        <motion.h1 initial={{x: "0"}} animate={{x: "-100%"}} transition={{repeat: Infinity, ease:"linear", duration: 6}} className='text-[10vw] leading-none whitespace-nowrap pr-20 p-3 mb-3 font-semibold uppercase'>
          We are ochi 
        </motion.h1>
      </div>
    </div>
  )
}

export default Marquee