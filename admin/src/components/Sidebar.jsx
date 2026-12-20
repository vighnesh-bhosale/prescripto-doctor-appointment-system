
import React, { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { assets } from '../assets/assets'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
    const { aToken } = useContext(AdminContext)

    const linkStyle = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
            isActive
                ? 'bg-indigo-100 text-indigo-600 border-r-4 border-indigo-500'
                : 'text-gray-600 hover:bg-gray-100'
        }`

    return (
        <div>
            {aToken &&
                <ul className='flex flex-col gap-2 mt-5 mx-2 text-sm'>

                    <li>
                        <NavLink to={'/admin-dashboard'} className={linkStyle}>
                            <img className='w-5 h-5' src={assets.home_icon} alt="" />
                            <p>Dashboard</p>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to={'/all-appointments'} className={linkStyle}>
                            <img className='w-5 h-5' src={assets.appointment_icon} alt="" />
                            <p>Appointments</p>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to={'/add-doctor'} className={linkStyle}>
                            <img className='w-5 h-5' src={assets.add_icon} alt="" />
                            <p>Add Doctor</p>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to={'/doctor-list'} className={linkStyle}>
                            <img className='w-5 h-5' src={assets.people_icon} alt="" />
                            <p>Doctors List</p>
                        </NavLink>
                    </li>

                </ul>
            }
        </div>
    )
}

export default Sidebar
