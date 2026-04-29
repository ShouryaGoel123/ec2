import React from 'react'
import  { Briefcase,BellRing,CarFront }from 'lucide-react';
const Navbar = () => {
  return (
    <>
   <div className="bg-gray-900/60 hover:backdrop-blur-md flex text-white top-0 sticky z-50 shadow-md w-full h-[50px] shadow-md border-b border-white/20">
      <div className=" mx-10 px-8 flex grid-cols-2 gap-220 items-center">
        <img src ="images.png" className=" w-20 h-10"/>

        <ul className="hidden md:flex space-x-8 text-l font-medium items-center">
          <li><a href="#" className="text-blue-900 hover:text-red-900 transition">home</a></li>
          <li><a href="#" className="text-blue-900 hover:text-red-900 transition">f1history</a></li>
          <li><a href="#" className="text-blue-900 hover:text-red-900 transition">aboutus</a></li>
          <li><a href="#" className="text-blue-900 hover:text-red-900 transition">contactus</a></li>

          <p className='flex items-center gap-4'>
          <a href="">  <Briefcase  size={30} color='white' /></a>
          <a href=""><BellRing size={30} color='white'/></a>
          <a href=""><CarFront size={30} color='white'/></a></p>
        </ul>
        <div className="md:hidden bg-black border-t border-gray-800 px-6 py-4 space-y-4 text-center">
          <a href="#" className="block hover:text-yellow-500">Home</a>
          <a href="#" className="block hover:text-yellow-500">shop</a>
          <a href="#" className="block hover:text-yellow-500">f1 history</a>
          <a href="#" className="block hover:text-yellow-500">About</a>
          <a href="#" className="block hover:text-yellow-500">Contact</a>

          
        </div>
        </div>
    </div>
    </>
  )
}

export default Navbar