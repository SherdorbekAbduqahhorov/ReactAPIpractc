import React from 'react'
import { Link } from 'react-router-dom'
function AsosiyNavbar() {
  return (
     <nav className="flex justify-between items-center px-10 py-5 bg-gray-800/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
        
                <h1 className="text-3xl font-bold text-blue-300 tracking-wider">
                  Logo
                </h1>
        
                <div className="flex gap-8 text-white text-lg">
                  <Link to='/' className="hover:text-blue-300 hover:scale-110 transition cursor-pointer">Home</Link>
                  <Link to='/about' className="hover:text-blue-300 hover:scale-110 transition cursor-pointer">About</Link>
                  <Link to='/connect' className="hover:text-blue-300 hover:scale-110 transition cursor-pointer">Contact</Link>
                </div>
              </nav>
  )
}

export default AsosiyNavbar