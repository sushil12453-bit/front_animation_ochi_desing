import React, { useEffect, useRef, useState } from 'react';

function Eyes() {

   const [rotate, setRotate] = useState(0);


    useEffect(() => {
      window.addEventListener("mousemove", (e)=>{
        let mouseX = e.clientX;
        let mouseY = e.clientY;
        
        let deltaX = mouseX - window.innerWidth/2;
        let deltaY = mouseY - window.innerHeight/2;

        var angle = Math.atan2(deltaY, deltaX) * (180/Math.PI);
        setRotate(angle-180);
      })
    })
    

  return (
    <div className='eyes w-full h-screen overflow-hidden'>
      <div data-scroll data-scroll-speed="-.7" className=' w-full relative h-full bg-cover bg-center bg-[url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-scaled.jpg")]'>
        <div className='absolute left-1/2 top-1/2 -translate-x-[50%] -translate-y-[50%]  flex gap-10 '>
           <div className='w-[15vw] flex items-center justify-center bg-zinc-100 h-[15vw] rounded-full'>
              <div className='relative w-2/3 items-center justify-center  bg-zinc-900 h-2/3 rounded-full'>
                <div style={{transform: `translate(-50%, -50%) rotate(${rotate}deg)`}} className=' left-1/2 top-1/2 -translate-x-[50%] -translate-y-[50%] absolute line w-full h-10'>
                    <div className='w-10 bg-zinc-100 h-10 rounded-full'></div>
                </div>
              </div>
           </div>
           <div className='w-[15vw] flex items-center justify-center bg-zinc-100 h-[15vw] rounded-full'>
              <div className='relative w-2/3 flex items-center justify-center bg-zinc-900 h-2/3 rounded-full'>
                <div style={{transform: `translate(-50%, -50%) rotate(${rotate}deg)`}} className=' left-1/2 top-1/2 -translate-x-[50%] -translate-y-[50%] absolute line w-full h-10'>
                    <div className='w-10 bg-zinc-100 h-10 rounded-full'></div>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}

export default Eyes