import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import User from "@/models/User";
import Payment from "@/models/Payment";
import connectDb from "@/db/connectdb";
import { NextResponse } from "next/server";

export const POST = async(req)=>{
    let body = await req.formData()
    body = Object.fromEntries(body)

    let payment = await Payment.findOne({oid: body.razorpay_order_id})

    if(!payment){
        return NextResponse.json({success: false, message: "Order id doesn't exist"})
    }

    let user = await User.findOne({username: payment.to_user})
    const secret = user.razorpaysecret

    let paymentVerification = validatePaymentVerification({"order_id": body.razorpay_order_id, "payment_id": body.razorpay_payment_id}, body.razorpay_signature, secret)

    if(paymentVerification){
        const updatePayment = await Payment.findOneAndUpdate({oid: body.razorpay_order_id}, {done: true}, {new: true})
        return NextResponse.redirect(`${process.env.NEXT_PUBLIC_URL}/${updatePayment.to_user}?paymentdone=true`)
    }
    else{
        return NextResponse.json({success: false, message: "Payment verification failed"})
    }
}