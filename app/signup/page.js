"use client"
import React, { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { registerUser } from '@/actions/Useraction'

const Signup = () => {
    const [form, setform] = useState({ name: "", email: "", username: "", password: "" })
    const [error, setError] = useState("")
    const router = useRouter()
    const ref = useRef()
    const passwordref = useRef()

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        const res = await registerUser(form)
        if (res?.error) {
            setError(res.error)
        } else {
            router.push('/login')
        }
    }

    const showPassword = () => {
        if (ref.current.src.includes("/eye.png")) {
            ref.current.src = "/eyecross.png"
            passwordref.current.type = "text"
        } else {
            ref.current.src = "/eye.png"
            passwordref.current.type = "password"
        }
    }

    return (
        <div className='flex flex-col gap-6 items-center w-full'>
            <h2 className='font-bold text-3xl text-center mt-14'>SignUp to Get Started</h2>
            <form onSubmit={handleSubmit} className='flex flex-col gap-2 w-auto p-4 md:p-0 md:w-lg '>
                {error && <p className='text-red-400 text-sm text-center'>{error}</p>}
                <div className="info w-full">
                    <label htmlFor="name">Name</label>
                    <input type="text" required className='bg-slate-700 px-3 py-1 w-full text-white rounded-lg' name='name' id='name' value={form.name} onChange={handleChange} />
                </div>
                <div className="info w-full">
                    <label htmlFor="email">Email</label>
                    <input type="email" required className='bg-slate-700 px-3 py-1 w-full text-white rounded-lg' name='email' id='email' value={form.email} onChange={handleChange} />
                </div>
                <div className="info w-full">
                    <label htmlFor="username">Username</label>
                    <input type="text" required className='bg-slate-700 px-3 py-1 w-full text-white rounded-lg' name='username' id='username' value={form.username} onChange={handleChange} />
                </div>
                <div className="info w-full relative">
                    <label htmlFor="password">Password</label>
                    <input ref={passwordref} type="password" required className='bg-slate-700 px-3 py-1 w-full text-white rounded-lg' name='password' id='password' value={form.password} onChange={handleChange} />
                    <span className='absolute right-4 top-7.5 text-center cursor-pointer' onClick={showPassword}><img ref={ref} src="/eye.png" alt="eye" className='w-5' /></span>
                </div>
                <button type="submit" className="text-white mt-2 rounded-lg bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 w-full">SignUp</button>
            </form>
        </div>
    )
}

export default Signup