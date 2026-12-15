import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center px-20  py-10  font-semibold'>
        <h2 className='text-3xl'>Navbar</h2>    
        <div className='flex justify-between px-8 py-4 gap-10'>
            <NavLink 
                to='/'
                style={({ isActive }) => ({color: isActive ? 'red' : 'white'})}
                >
                Home
            </NavLink>

            <NavLink 
                to='/About'
                style={({ isActive }) => ({color: isActive ? 'red' : 'white'})}>
                About
            </NavLink>

            <NavLink 
                to='/Courses'
                style={({ isActive }) => ({color: isActive ? 'red' : 'white'})}>
                Courses
            </NavLink>
        </div>
      </div>
  )
}

export default Navbar

