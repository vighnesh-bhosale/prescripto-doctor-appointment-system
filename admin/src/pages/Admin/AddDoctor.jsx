import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { AdminContext } from './../../context/AdminContext';
import { toast } from 'react-toastify';
import axios from 'axios'

const AddDoctor = () => {
    const [docImg, setDocImg] = useState(false)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [experience, setExperience] = useState('1 Year')
    const [fees, setFees] = useState('')
    const [about, setAbout] = useState('')
    const [speciality, setSpeciality] = useState('General physician')
    const [degree, setDegree] = useState('')
    const [address1, setAddress1] = useState('')
    const [address2, setAddress2] = useState('')

    const {backendUrl,aToken} = useContext(AdminContext)

    const onSubmitHandler = async (event) => {
    event.preventDefault()
    
    try {

        if(!docImg){
            return toast.error('Image not selected')
        }
        const formData = new FormData()

        formData.append('image', docImg)
        formData.append('name', name)
        formData.append('email', email)
        formData.append('password', password)
        formData.append('experience', experience)
        formData.append('fees', Number(fees))
        formData.append('about', about)
        formData.append('speciality', speciality)
        formData.append('degree', degree)
        formData.append(
        'address',
        JSON.stringify({
        line1: address1,
        line2: address2
        }))

        // Console log FormData
        formData.forEach((value, key) => {
        console.log(`${key} : ${value}`)
        })

        const {data} = await axios.post(backendUrl + '/api/admin/add-doctor',formData,{headers:{aToken}})
        if (data.success) {
            toast.success(data.message)
            setDocImg(false)
            setName('')
            setPassword('')
            setEmail('')
            setAddress1('')
            setAddress2('')
            setDegree('')
            setAbout('')
            setFees('')

        } else {
            toast.error(data.message)
        }

    } catch (error) {
        toast.error(error.message)
        console.log(error)
    }

    }

  return (
    
    <form onSubmit={onSubmitHandler} className='m-3 sm:m-5 w-full'>

        <p className='mb-5 text-lg font-semibold text-gray-700'>
        Add Doctor
        </p>

        <div className='bg-white px-4 sm:px-8 py-6 sm:py-8 border border-gray-200 rounded-xl w-full max-w-4xl'>

            <div className='flex items-center gap-4 mb-8 text-gray-600'>

                <label htmlFor="doc-img" className='cursor-pointer'>
                <img
                    className='w-20 h-20 object-cover rounded-lg border border-gray-200'
                    src={docImg ? URL.createObjectURL(docImg) :assets.upload_area}
                    alt="Upload doctor"
                />
                </label>

                <input onChange={(e)=>setDocImg(e.target.files[0])}
                type="file"
                id="doc-img"
                hidden
                accept="image/*"
                />

                <p className='text-sm'>
                Upload doctor <br /> picture
                </p>

            </div>

            <div className='flex flex-col lg:flex-row gap-8'>

                <div className='flex flex-col gap-5 flex-1'>
                    <div className='flex flex-col gap-2'>
                        <p className='text-sm font-medium text-gray-700'>Doctor name</p>
                        <input  onChange={(e) => setName(e.target.value)} value={name}
                          className='w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500'
                          type="text" placeholder='Name' required />
                    </div>

                    <div className='flex flex-col gap-2'>
                        <p className='text-sm font-medium text-gray-700'>Doctor Email</p>
                        <input onChange={(e) => setEmail(e.target.value)} value={email}
                         className='w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500'
                         type="email" placeholder='Email' required />
                    </div>

                    <div className='flex flex-col gap-2'>
                        <p className='text-sm font-medium text-gray-700'>Doctor Password</p>
                        <input onChange={(e) => setPassword(e.target.value)} value={password}
                         className='w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500' 
                         type="password" placeholder='Password' required />
                    </div>

                    <div className='flex flex-col gap-2'>
                        <p className='text-sm font-medium text-gray-700'>Experience</p>
                        <select onChange={(e) => setExperience(e.target.value)} value={experience}
                        className='w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500 bg-white' name="experience" required>
                            <option value="">Select Experience</option>
                            <option value="1 Year">1 Year</option>
                            <option value="2 Year">2 Year</option>
                            <option value="3 Year">3 Year</option>
                            <option value="4 Year">4 Year</option>
                            <option value="5 Year">5 Year</option>
                            <option value="6 Year">6 Year</option>
                            <option value="7 Year">7 Year</option>
                            <option value="8 Year">8 Year</option>
                            <option value="9 Year">9 Year</option>
                            <option value="10 Year">10 Year</option>
                        </select>
                    </div>

                    <div className='flex flex-col gap-2'>
                        <p className='text-sm font-medium text-gray-700'>Fees</p>
                        <input onChange={(e) => setFees(e.target.value)} value={fees}
                         className='w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500'
                         type="number" placeholder='Fees' required />
                    </div>

                </div>
             
                <div className='flex flex-col gap-5 flex-1'>
                    <div className='flex flex-col gap-2'>
                        <p className='text-sm font-medium text-gray-700'>Speciality</p>
                        <select onChange={(e) => setSpeciality(e.target.value)} value={speciality}
                         className='w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500 bg-white'
                         name="speciality" required>
                            <option value="">Select Speciality</option>
                            <option value="General physician">General physician</option>
                            <option value="Gynecologist">Gynecologist</option>
                            <option value="Dermatologist">Dermatologist</option>
                            <option value="Pediatricians">Pediatricians</option>
                            <option value="Neurologist">Neurologist</option>
                            <option value="Gastroenterologist">Gastroenterologist</option>
                        </select>
                    </div>

                    <div className='flex flex-col gap-2'>
                        <p className='text-sm font-medium text-gray-700'>Education</p>
                        <input onChange={(e) => setDegree(e.target.value)} value={degree}
                         className='w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500' 
                         type="text" placeholder='Education' required />
                    </div>

                    <div className='flex flex-col gap-2'>
                        <p className='text-sm font-medium text-gray-700'>Address</p>
                        <input   onChange={(e) => setAddress1(e.target.value)} value={address1}
                        className='w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500' type="text" placeholder='Address 1' required />
                        <input   onChange={(e) => setAddress2(e.target.value)} value={address2}
                         className='w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500' type="text" placeholder='Address 2' required />
                    </div>

                </div>

            </div>

            <div className='mt-6 flex flex-col gap-2'>
                <p className='text-sm font-medium text-gray-700'>About Doctor</p>
                <textarea  onChange={(e) => setAbout(e.target.value)} value={about}
                className='w-full border border-gray-300 rounded-lg px-3 py-3 text-sm outline-none focus:border-indigo-500 resize-y'
                placeholder='Write about doctor'
                rows={5}
                required
                />
            </div>

            <button type ='submit' className='mt-6 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium px-12 py-3 rounded-lg transition-colors'>
                Add Doctor
            </button>

        </div>

</form>

  )
}

export default AddDoctor