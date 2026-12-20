
import React, { useState } from 'react'
import { assets } from '../assets/assets'

const MyProfile = () => {

  const [userData, setUserData] = useState({
    name: "Edward Vincent",
    image: assets.profile_pic,
    email: 'richardjameswap@gmail.com',
    phone: '+1 123 456 7890',
    address: {
      line1: "57th Cross, Richmond",
      line2: "Circle, Church Road, London"
    },
    gender: 'Male',
    dob: '2000-01-20'
  })

  const [isEdit, setIsEdit] = useState(false)

  return (
    <div className='max-w-4xl mx-auto px-4 sm:px-6 py-10'>

      {/* Profile Image */}
      <div className='flex flex-col items-center sm:items-start gap-4 mb-8'>

        <img
          className='w-32 h-32 rounded-full object-cover shadow-md'
          src={userData.image}
          alt="Profile"
        />

        {/* Name */}
        {isEdit
          ? <input
              className='text-2xl font-semibold text-gray-700 border border-gray-300 rounded-lg px-4 py-2 w-full max-w-sm focus:outline-none focus:border-indigo-500'
              type="text"
              value={userData.name}
              onChange={e => setUserData(prev => ({
                ...prev,
                name: e.target.value
              }))}
            />
          : <p className='text-2xl font-semibold text-gray-800'>
              {userData.name}
            </p>
        }

      </div>

      <hr className='border-gray-200 mb-8' />

      {/* Contact Information */}
      <div className='bg-white border border-gray-200 rounded-xl p-5 sm:p-8 mb-6 shadow-sm'>

        <p className='text-lg font-semibold text-gray-700 mb-6'>
          CONTACT INFORMATION
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>

          {/* Email */}
          <div>
            <p className='text-sm font-medium text-gray-500 mb-2'>
              Email ID
            </p>
            <p className='text-sm text-gray-700 break-all'>
              {userData.email}
            </p>
          </div>

          {/* Phone */}
          <div>
            <p className='text-sm font-medium text-gray-500 mb-2'>
              Phone
            </p>

            {isEdit
              ? <input
                  className='profile-input'
                  type="text"
                  value={userData.phone}
                  onChange={e => setUserData(prev => ({
                    ...prev,
                    phone: e.target.value
                  }))}
                />
              : <p className='text-sm text-gray-700'>
                  {userData.phone}
                </p>
            }
          </div>

          {/* Address */}
          <div className='sm:col-span-2'>
            <p className='text-sm font-medium text-gray-500 mb-2'>
              Address
            </p>

            {isEdit
              ? <div className='flex flex-col gap-3'>

                  <input
                    className='profile-input'
                    type="text"
                    value={userData.address.line1}
                    onChange={e => setUserData(prev => ({
                      ...prev,
                      address: {
                        ...prev.address,
                        line1: e.target.value
                      }
                    }))}
                  />

                  <input
                    className='profile-input'
                    type="text"
                    value={userData.address.line2}
                    onChange={e => setUserData(prev => ({
                      ...prev,
                      address: {
                        ...prev.address,
                        line2: e.target.value
                      }
                    }))}
                  />

                </div>

              : <p className='text-sm text-gray-700 leading-6'>
                  {userData.address.line1}
                  <br />
                  {userData.address.line2}
                </p>
            }

          </div>

        </div>
      </div>

      {/* Basic Information */}
      <div className='bg-white border border-gray-200 rounded-xl p-5 sm:p-8 mb-8 shadow-sm'>

        <p className='text-lg font-semibold text-gray-700 mb-6'>
          BASIC INFORMATION
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>

          {/* Gender */}
          <div>
            <p className='text-sm font-medium text-gray-500 mb-2'>
              Gender
            </p>

            {isEdit
              ? <select
                  className='profile-input bg-white'
                  value={userData.gender}
                  onChange={e => setUserData(prev => ({
                    ...prev,
                    gender: e.target.value
                  }))}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>

              : <p className='text-sm text-gray-700'>
                  {userData.gender}
                </p>
            }
          </div>

          {/* Birthday */}
          <div>
            <p className='text-sm font-medium text-gray-500 mb-2'>
              Birthday
            </p>

            {isEdit
              ? <input
                  className='profile-input'
                  type="date"
                  value={userData.dob}
                  onChange={e => setUserData(prev => ({
                    ...prev,
                    dob: e.target.value
                  }))}
                />

              : <p className='text-sm text-gray-700'>
                  {userData.dob}
                </p>
            }
          </div>

        </div>
      </div>

      {/* Edit / Save Button */}
      <div className='flex justify-center sm:justify-start'>

        {isEdit
          ? <button
              className='bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium px-10 py-3 rounded-full transition-all duration-300 cursor-pointer shadow-sm'
              onClick={() => setIsEdit(false)}
            >
              Save Information
            </button>

          : <button
              className='border border-indigo-500 text-indigo-500 hover:bg-indigo-500 hover:text-white text-sm font-medium px-10 py-3 rounded-full transition-all duration-300 cursor-pointer'
              onClick={() => setIsEdit(true)}
            >
              Edit
            </button>
        }

      </div>

    </div>
  )
}

export default MyProfile
