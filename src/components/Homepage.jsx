import React from 'react'
import { Link } from 'react-router-dom'
const Homepage = () => {
  return (
    <div className='w-full h-auto p-2 flex flex-cols-2'>
        <img src='2026-formula-1-rules.webp' alt='f1 image' className='relative w-1/2 rounded-4xl'/>
        <p className='w-1/2 items-center p-10 bg-gray-400/60 rounded-4xl h-1/2 text-center mt-30 m-20'>Formula One (F1) is the highest class of international, open-wheel, single-seater racing, widely regarded as the pinnacle of motorsport. Sanctioned by the FIA and owned by Liberty Media, it features 10 teams (constructors) creating advanced machines that compete in a 24-race global championship (as of 2026). The "formula" refers to strict rules all cars must follow regarding engineering and safety, with teams often pushing technology to the limit to gain speed, leading to high-tech innovations and intense competition. Races, known as Grand Prix, are held on specialized circuits and street tracks, with top drivers often experiencing extreme G-forces.<br/>
        <button className=' bg-blue-800 hover:bg-red-800 justify-center mt-8 rounded'> know more </button></p>
        <p>< Link to='/' element={<Homepage/>} /></p>
        
    </div>
  )
}

export default Homepage
