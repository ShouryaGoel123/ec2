import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-white text-white border-t border-gray-800 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8">

       
        <div>
            <img src="images.png" className=''/>
          <h2 className="text-2xl font-bold tracking-widest text-yellow-500">
          </h2>
          <p className="text-gray-400 mt-4 text-sm"></p>
            
        </div>

      
        <div>
          <h3 className="text-lg font-semibold mb-4 text-yellow-500">Shop</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-blue-700">HELMETS</a></li>
            <li><a href="#" className="hover:text-blue-700">JACKETS</a></li>
            <li><a href="#" className="hover:text-blue-700">BOOKINGS</a></li>
            <li><a href="#" className="hover:text-blue-700">F1 CAR MINIATURES</a></li>
          </ul>
        </div>

     
        <div>
          <h3 className="text-lg font-semibold mb-4 text-yellow-500">organization</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-blue-700">About Us</a></li>
            <li><a href="#" className="hover:text-blue-700">Contact</a></li>
            <li><a href="#" className="hover:text-blue-700">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-700">Terms & Conditions</a></li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-lg font-semibold mb-4 text-yellow-500">
            subscription
          </h3>
          <p className="text-gray-400 text-sm mb-4">
            Get updates on latest F1 items and offers.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Enter email"
              className="w-full px-3 py-2 text-black rounded-l-md outline-none"
            />
            <p>bdbhbafdbh@email.com</p>
          </div>
          
        </div>
      </div>
      <div className="text-center text-gray-500 text-sm border-t border-gray-800 py-4">
        Formula F1 Organisation. All rights reserved.@2026
      </div>
    </footer>
  )
}

export default Footer