import React from 'react'

function About() {
  return (
    <div className='w-full p-20 bg-yellow-500 rounded-tl-3xl rounded-tr-3xl text-black'>
      <h1 className='text-[4vw] leading-[4.5vw] tracking-tight'>Ochi is a strategic partner for fast-growing tech businesses that need to raise funds, sell products, explain complex ideas, and great people.</h1>
      <div className='w-full flex gap-5 border-t-[2px] pt-10 mt-20 border-yellow-800'>
        <div className='w-1/2 '>
          <h1 className='text-6xl'>Our approach</h1>
          <button className='uppercase px-10 py-6 bg-zinc-900 text-white rounded-full mt-10 flex items-center gap-9'>Read More
            <div className='w-2 h-2 bg-zinc-100 rounded-full '></div>
          </button> 
        </div>
        <div className='w-1/2 bg-yellow-500 h-[60vh] rounded-3xl oveflow-hidden'>
        <img className='rounded-xl ' src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-1326x939.jpg" alt="" /></div>
      </div>
    </div>
  )
}

export default About