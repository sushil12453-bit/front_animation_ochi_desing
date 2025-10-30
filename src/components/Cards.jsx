import React from 'react'

function Cards() {
  return (
    <div className='w-full h-screen flex gap-5 items-center px-10 bg-zinc-900'>
      <div className='cardcontainer h-[50vh] w-1/2'>
        <div className='relative pointer-cursor card w-full flex items-center justify-center rounded-xl h-full bg-green-950'>
          <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
          <button className='absolute rounded-full px-5 py-1  left-10 bottom-10 border-2 pointer-cursor'>&copy;2019-2022</button>
        </div>
      </div>
      <div className='cardcontainer w-1/2 flex gap-5 h-[50vh]'>
        <div className='relative flex items-center justify-center card w-1/2 rounded-xl h-full bg-gray-800'>
          <img className='w-32 pointer-cursor' src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
          <button className='absolute rounded-full px-5 py-1  left-10 bottom-10 border-2 '>RATING 5.0 ON CLUTCH</button>
          </div>

        <div className='relative flex items-center justify-center  card w-1/2 rounded-xl h-full bg-zinc-800'>
          <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="" />
          <button className='absolute rounded-full px-5 py-1  left-10 bottom-10 border-2 '>BUSINESS BOOTCAMP ALUMNI</button></div>
      </div>
    </div>
  )
}

export default Cards;