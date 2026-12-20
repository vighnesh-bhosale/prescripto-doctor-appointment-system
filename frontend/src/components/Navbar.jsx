import React, { useState } from 'react'
import {assets} from '../assets/assets'
// Import useNavigate hook from react-router-dom
import { NavLink, useNavigate } from 'react-router-dom'


const Navbar = () => {

    const navigate = useNavigate() // Create navigate function inside component  

    const [showMenu,setShowMenu] = useState(false)
    const [token,setToken] = useState(true)  //token is true then user logged in

  return (
    <div className='flex items-center justify-between py-4 mb-5 border-b border-gray-300'>
        
            <img  className='w-36 sm:w-40 md:w-44 cursor-pointer' src={assets.logo} alt="" /> 
          
            <ul className='hidden md:flex items-center gap-5 lg:gap-8 text-sm font-medium text-gray-700'>
                <NavLink to='/' className='flex flex-col items-center gap-1'>
                    <li>HOME</li>
                    <hr className='w-3/5 border-none bg-blue-600 hidden'/>
                </NavLink>
        
                <NavLink to='/doctors' className='flex flex-col items-center gap-1'>
                    <li>ALL DOCTORS</li>
                    <hr className='w-3/5 border-none bg-blue-600 hidden'/>
                </NavLink>

                <NavLink to='/about' className='flex flex-col items-center gap-1'>
                    <li>ABOUT</li>
                    <hr className='w-3/5 border-none bg-blue-600 hidden'/>
                </NavLink>

                <NavLink to='/contact' className='flex flex-col items-center gap-1'>
                    <li>CONTACT</li>
                    <hr className='w-3/5 border-none bg-blue-600 hidden'/>
                </NavLink>
                

            </ul>
            <div className='flex items-center gap-4'>
                {
                    token 
                    ? <div  className='flex items-center gap-2 cursor-pointer group relative'>

                        <img className='w-8 h-8 rounded-full object-cover'
                        src={assets.profile_pic} alt="profile" />

                        <img className='w-2.5 transition-transform duration-300 group-hover:rotate-180'
                        src={assets.dropdown_icon} alt="dropdown" />

                        <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
                            <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                                <p onClick={()=>navigate('/my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
                                <p onClick={()=>navigate('/my-appointments')} className='hover:text-black cursor-pointer'>My Appointment</p>
                                <p onClick={()=>setToken(false)} className='hover:text-black cursor-pointer'>LogOut</p>
                            </div>
                        </div>

                    </div>

                    :<button onClick={()=>navigate('/login')} className='bg-blue-600 text-white text-xs sm:text-sm px-4 sm:px-6 py-2.5 rounded-full font-light hover:bg-blue-700 transition-all duration-300'> Create account</button>
                }
                
                <img onClick={()=>setShowMenu(true)} className='w-6 cursor-pointer md:hidden' src={assets.menu_icon} alt="" />
                
                {/* Mobile Menu */}

                <div className={`${showMenu ? 'fixed w-full' : 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 overflow-hidden bg-white transition-all duration-300 z-50`}>

                    <div className='flex items-center justify-between px-5 py-6'>
                        <img className='w-36' src={assets.logo} alt="" /><img
                        className='w-7 cursor-pointer'
                        onClick={() => setShowMenu(false)}
                        src={assets.cross_icon}
                        alt="Close"
                         />
                    </div>

                    <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium text-gray-700'>

                        <NavLink onClick={() => setShowMenu(false)} to='/'
                        className='w-full text-center py-3 rounded-md hover:bg-blue-50 hover:text-blue-600 transition-all duration-300'>
                        Home
                        </NavLink>

                        <NavLink onClick={() => setShowMenu(false)} to='/doctors'
                        className='w-full text-center py-3 rounded-md hover:bg-blue-50 hover:text-blue-600 transition-all duration-300'>
                        ALL DOCTORS
                        </NavLink>

                        <NavLink onClick={() => setShowMenu(false)} to='/about'
                        className='w-full text-center py-3 rounded-md hover:bg-blue-50 hover:text-blue-600 transition-all duration-300'>
                        ABOUT
                        </NavLink>

                        <NavLink onClick={() => setShowMenu(false)} to='/contact'
                        className='w-full text-center py-3 rounded-md hover:bg-blue-50 hover:text-blue-600 transition-all duration-300'>
                        CONTACT
                        </NavLink>

                    </ul>
                </div>

                
                

            </div>

        
       
    </div>
  )
}

export default Navbar