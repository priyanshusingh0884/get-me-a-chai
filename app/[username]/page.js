import Paymentpage from '@/components/Paymentpage'
import React from 'react'
import User from '@/models/User'
import { notFound } from 'next/navigation'
import connectDb from '@/db/connectdb'

const Username = async ({ params }) => {
  const { username } = await params
  const checkUser = async () => {
      await connectDb()
      let u = await User.findOne({ username })
      if (!u) {
        return notFound()
      }
    }
    await checkUser()

  return (
    < div >
    <Paymentpage username={username} />
    </div >
  )
}

export default Username

export async function generateMetadata({ params }) {
  const { username } = await params
  return {
    title: `Support ${username} - Get Me A Chai`,
  }
}
