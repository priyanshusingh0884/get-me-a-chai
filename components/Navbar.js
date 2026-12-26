"use client"
import Link from 'next/link'
import React from 'react'
import { useState } from 'react'
import { useSession, signIn, signOut } from "next-auth/react"

const Navbar = () => {
    const { data: session } = useSession()
    const [showDropdown, setshowDropdown] = useState(false)
    return (
        <nav className='flex justify-between items-center px-4 h-16 bg-slate-900'>
            <Link href="/" className="logo flex justify-center items-center gap-2 cursor-pointer">
                <img className='w-10' src="/tea.gif" alt="tea" />
                <p className='font-bold'>Get Me a Chai!</p>
            </Link>
            <div className="flex items-center justify-center gap-4">
                {session && <>
                    <button id="dropdownDefaultButton" onClick={() => { setshowDropdown(!showDropdown) }} onBlur={() => {
                        setTimeout(() => {
                            setshowDropdown(false)
                        }, 300);
                    }} data-dropdown-toggle="dropdown" className="text-white flex relative gap-2 items-center rounded-lg bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5" type="button">
                        <span>Account</span>
                        <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
                        </svg>
                    </button>


                    {showDropdown && <div id="dropdown" className="z-10 absolute top-15 right-24 bg-slate-700  rounded-md shadow-lg w-44">
                        <ul className="py-2 text-sm text-body font-medium" aria-labelledby="dropdownDefaultButton">
                            <li>
                                <Link href="/dashboard" className="inline-flex items-center w-full p-2 hover:bg-slate-600 hover:text-heading cursor-pointer">Dashboard</Link>
                            </li>
                            <li>
                                <Link href={"/" + session.user.name} className="inline-flex items-center w-full p-2 hover:bg-slate-600 hover:text-heading rounded cursor-pointer">Your Page</Link>
                            </li>
                            <li>
                                <Link href="#" className="inline-flex items-center w-full p-2 hover:bg-slate-600 hover:text-heading rounded cursor-pointer" onClick={() => { signOut() }}>Sign out</Link>
                            </li>
                        </ul>
                    </div>}</>
                }
                {session && <button onClick={() => { signOut() }} className="text-white rounded-lg bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 cursor-pointer">Logout</button>}
            </div>

            {!session && <div className="flex items-center justify-center gap-4">
                <Link href="/login"><button type="button" className="text-white rounded-lg bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 cursor-pointer">Login</button></Link>

                <Link href="/signup"><button type="button" className="text-white rounded-lg bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 cursor-pointer">Sign Up</button></Link> </div>}

        </nav>
    )
}

export default Navbar
