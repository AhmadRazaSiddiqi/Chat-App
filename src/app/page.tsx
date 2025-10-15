'use client'
import React from 'react'
import Lottie from 'react-lottie'
import animationdata from '../../public/HeroAnimation.json'
function Home() {
  return (
    <section className='h-screen content-center'>
      <div className=' grid grid-cols-2 w-full px-3'>
        <div className='h-96 p-2 content-center'>
          <h1 className='text-4xl font-black mb-1.5' >Real Time Chat App</h1>
        <h3 className=' text-2xl font-medium text-justify'>A Real time chat app based on the concepts of Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione, blanditiis! Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia labore laudantium sint. Ipsum assumenda maxime facilis eligendi necessitatibus magni quis.</h3></div>
        <div className='h-96'>
          <Lottie options={{animationData:animationdata,autoplay:false}}/>
        </div>
      </div>
    
    <button className='ml-[50%] mt-12 bg-slate-900 p-3 rounded-xl cursor-pointer'>Get Started</button>
    </section>
  )
}

export default Home