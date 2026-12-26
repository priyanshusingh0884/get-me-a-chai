"use client"
import { fetchUser, updateProfile } from '@/actions/Useraction'
import React from 'react'
import { useState, useEffect } from 'react'
import { useSession, signIn, signOut } from "next-auth/react"
import { useRouter } from 'next/navigation'
import { ToastContainer, toast } from 'react-toastify';

const Dashboard = () => {
  const [form, setform] = useState({ name: "", email: "", username: "", profilepic: "", coverpic: "", razorpayid: "", razorpaysecret: "" })
  const { data: session } = useSession()
  const router = useRouter()

  useEffect(() => {
    document.title = "Dashboard - Get Me A Chai" 
    if(!session){
      router.push("/login")
    }
    else{
      getData()
    }
  }, [session, router])
  
  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }

  const getData = async () => {
    let user = await fetchUser(session.user.name)
    setform(user)
  }

  const handleSubmit = async(e)=>{
    await updateProfile(e, session.user.name)
    toast("Profile Updated!")
  }

  return (
    <div className='flex flex-col items-center w-full'>
      <h2 className='font-bold text-center mt-14 text-3xl'>Welcome to your Dashboard</h2>
      <form action={handleSubmit} className='flex flex-col gap-2 w-auto p-4 md:p-0 md:w-lg mt-4'>
        <div className="info w-full">
          <label htmlFor="name">Name</label>
          <input type="text" className='bg-slate-700 px-3 py-1 w-full text-white rounded-lg' name='name' id='name' value={form.name ? form.name : ""} onChange={handleChange} />
        </div>
        <div className="info w-full">
          <label htmlFor="email">Email</label>
          <input type="text" className='bg-slate-700 px-3 py-1 w-full text-white rounded-lg' name='email' id='email' value={form.email ? form.email : ""} onChange={handleChange} />
        </div>
        <div className="info w-full">
          <label htmlFor="username">Username</label>
          <input type="text" className='bg-slate-700 px-3 py-1 w-full text-white rounded-lg' name='username' id='username' value={form.username ? form.username : ""} onChange={handleChange} />
        </div>
        <div className="info w-full">
          <label htmlFor="profilepic">Profile Picture</label>
          <input type="text" className='bg-slate-700 px-3 py-1 w-full text-white rounded-lg' name='profilepic' id='profilepic' value={form.profilepic ? form.profilepic : ""} onChange={handleChange} />
        </div>
        <div className="info w-full">
          <label htmlFor="coverpic">Cover Picture</label>
          <input type="text" className='bg-slate-700 px-3 py-1 w-full text-white rounded-lg' name='coverpic' id='coverpic' value={form.coverpic ? form.coverpic : ""} onChange={handleChange} />
        </div>
        <div className="info w-full">
          <label htmlFor="razorpayid">Razorpay ID</label>
          <input type="password" className='bg-slate-700 px-3 py-1 w-full text-white rounded-lg' name='razorpayid' id='razorpayid' value={form.razorpayid ? form.razorpayid : ""} onChange={handleChange} />
        </div>
        <div className="info w-full">
          <label htmlFor="razorpaysecret">Razorpay Secret</label>
          <input type="password" className='bg-slate-700 px-3 py-1 w-full text-white rounded-lg' name='razorpaysecret' id='razorpaysecret' value={form.razorpaysecret ? form.razorpaysecret : ""} onChange={handleChange} />
        </div>
        <button type="submit" className="text-white mt-2 rounded-lg bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 w-full">Save</button>
      </form>
      <ToastContainer />
    </div>
  )
}

export default Dashboard
