
import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 text-gray-700'>
        <p>ABOUT <span className='text-gray-700 text-2xl pt-10'>US</span></p>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-12'>

        <img className='w-full md:max-w-90' src={assets.about_image} alt="" />

        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>

          <p>
            Welcome to Prescripto, your trusted partner in managing your healthcare needs conveniently and efficiently. At Prescripto, we understand the challenges individuals face when it comes to scheduling doctor appointments and managing their health records.
          </p>

          <p>
            Prescripto is committed to excellence in healthcare technology. We continuously strive to enhance our platform, integrating the latest advancements to improve user experience and deliver superior service. Whether you're booking your first appointment or managing ongoing care, Prescripto is here to support you every step of the way.
          </p>

          <b className='text-gray-800'>Our Vision</b>

          <p>
            Our vision at Prescripto is to create a seamless healthcare experience for every user. We aim to bridge the gap between patients and healthcare providers, making it easier for you to access the care you need, when you need it.
          </p>

        </div>

      </div>


      {/* WHY CHOOSE US */}
      <div className='text-xl my-4'>
        <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
      </div>

      <div className='flex flex-col md:flex-row mb-20'>

        {/* Efficiency */}
        <div className='border border-gray-300 px-8 md:px-14 py-6 sm:py-12 flex flex-col gap-5 text-gray-600 cursor-pointer hover:bg-indigo-500 hover:text-white transition-all duration-300'>
          <b>Efficiency :</b>
          <p className='text-gray-350 text-sm'>
          Streamlined appointment scheduling that fits into your busy lifestyle.
          </p>
        </div>

        {/* Convenience */}
        <div className='border border-gray-300 px-8 md:px-14 py-6 sm:py-12 flex flex-col gap-5 text-gray-600 cursor-pointer hover:bg-indigo-500 hover:text-white transition-all duration-300'>
          <b>Convenience :</b>
          <p className='text-gray-350 text-sm'>
          Access to a network of trusted healthcare professionals in your area.
          </p>
        </div>

        {/* Personalization */}
        <div className='border border-gray-300 px-8 md:px-14 py-6 sm:py-12 flex flex-col gap-5 text-gray-600 cursor-pointer hover:bg-indigo-500 hover:text-white transition-all duration-300'>
          <b>Personalization :</b>
          <p className='text-gray-350 text-sm'>
          Tailored recommendations and reminders to help you stay on top of your health.
          </p>
        </div>

      </div>


    </div>
  )
}

export default About
