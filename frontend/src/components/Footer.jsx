
import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='mx-4 sm:mx-10 md:mx-14 lg:mx-20 mt-20'>

        <div className='flex flex-col md:grid md:grid-cols-[3fr_1fr_1fr] gap-10 py-10 text-sm'>

            {/*-------Left Section------*/}
            <div className='flex flex-col items-start gap-5'>
                <img className='w-40' src={assets.logo} alt="" />
                <p className='text-gray-600 leading-6 max-w-md'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, in doloribus sint necessitatibus ratione numquam itaque molestiae accusamus sed aliquid.
                </p>
            </div>

            {/*-------centre Section------*/}
            <div>
                <p className='text-lg font-semibold mb-5'>COMPANY</p> 
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li className='hover:text-black cursor-pointer'>Home</li>
                    <li className='hover:text-black cursor-pointer'>About us</li>
                    <li className='hover:text-black cursor-pointer'>Contact us</li>
                    <li className='hover:text-black cursor-pointer'>Private policy</li>
                </ul>
            </div>

            {/*-------right Section------*/}
            <div>
                <p className='text-lg font-semibold mb-5'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>+91 98765 43210</li>
                    <li>support@doctorappointment.com</li>
                </ul>
            </div>
        </div>

         {/*-------copy right Section------*/}
         <div className='border-t border-gray-300 py-5 text-center text-sm text-gray-600'>
            <p>Copyright 2026@ Prescripto - All right reserved.</p>
         </div>
      
    </div>
  )
}

export default Footer
