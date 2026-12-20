
import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'


const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors,changeAvailability } = useContext(AdminContext)

  useEffect(() => {
    if (aToken) {
      getAllDoctors()
    }
  }, [aToken])

  return (
    <div className='w-full p-5'>
      <h1 className='text-2xl font-semibold text-gray-800 mb-6'>
        All Doctors
      </h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
        {
          doctors.map((item,index) => (
            <div key={index} className='border border-gray-200 rounded-xl overflow-hidden bg-white hover:shadow-lg transition-all duration-300'>

              <img
                src={item.image}
                alt=""
                 className='w-full h-56 object-contain bg-gray-50 p-2'
              />

              <div className='p-4'>
                <p className='text-lg font-semibold text-gray-800'>
                  {item.name}
                </p>

                <p className='text-sm text-gray-500 mt-1'>
                  {item.speciality}
                </p>

                <div className='flex items-center gap-2 mt-4'>
                  <input onChange={()=>changeAvailability(item._id)}
                    type="checkbox"
                    checked={item.available}
                    className='w-4 h-4 accent-indigo-500 cursor-pointer'
                  />

                  <p className='text-sm text-gray-600'>
                    Available
                  </p>
                </div>

              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default DoctorsList