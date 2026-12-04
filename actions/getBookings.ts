import prismadb from "@/lib/prismadb";
import type { Booking } from "@prisma/client";

// This is called from a PUBLIC page (/hotel-details/:id) and the result is sent to the
// browser, so it must never include personal data (name, email, user id, payment id).
export type PublicBooking = Pick<
  Booking,
  "roomId" | "startDate" | "endDate" | "paymentStatus"
>;

export const getBookings = async(hotelId:string): Promise<PublicBooking[]> =>{
    try {
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate()-1)

        const bookings = await prismadb.booking.findMany({
            where:{
                hotelId,
                endDate: {
                    gt:yesterday
                }
            },
            select:{
                roomId: true,
                startDate: true,
                endDate: true,
                paymentStatus: true,
            }
        })
        return bookings
    } catch(error:any){
        console.log(error)
        throw new Error(error)
    }
}