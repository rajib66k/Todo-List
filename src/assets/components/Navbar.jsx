import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between p-2 px-12 bg-indigo-900 text-white'>
        <div>
            <span className='font-bold text-xl'>iTask</span>
        </div>
        <ul className='flex gap-8'>
            <li className='cursor-pointer'>Home</li>
            <li className='cursor-pointer'>Your Tasks</li>
        </ul>
    </nav>
  )
}

export default Navbar
