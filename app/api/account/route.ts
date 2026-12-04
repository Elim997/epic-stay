import prismadb from "@/lib/prismadb";
import { auth, clerkClient } from "@clerk/nextjs";
import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2023-10-16",
});

// Self-service "delete my account and data" (GDPR Art. 17 / CCPA deletion / Israel PPL).
//
// - Unpaid bookings are deleted and their open payment intents cancelled.
// - Paid bookings are kept for accounting, but de-identified (no name, no email, and
//   the user id is replaced), so they can no longer be linked back to the person.
// - Hotel owners must remove their hotels first, so listings and other guests'
//   bookings are never deleted by accident.
// - Finally the Clerk account is deleted.
export async function DELETE() {
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const ownedHotels = await prismadb.hotel.count({ where: { userId } });
    if (ownedHotels > 0) {
      return NextResponse.json(
        {
          error:
            "You still have hotels listed. Delete them from My Hotels first, then delete your account.",
        },
        { status: 409 }
      );
    }

    const upcomingStays = await prismadb.booking.count({
      where: { userId, paymentStatus: true, endDate: { gt: new Date() } },
    });
    if (upcomingStays > 0) {
      return NextResponse.json(
        {
          error:
            "You have upcoming paid stays. Please cancel them (see the refund policy) or wait until they end before deleting your account.",
        },
        { status: 409 }
      );
    }

    const unpaid = await prismadb.booking.findMany({
      where: { userId, paymentStatus: false },
      select: { paymentIntentId: true },
    });
    for (const { paymentIntentId } of unpaid) {
      try {
        await stripe.paymentIntents.cancel(paymentIntentId);
      } catch {
        // Already cancelled or finalised: nothing to release.
      }
    }

    await prismadb.booking.deleteMany({
      where: { userId, paymentStatus: false },
    });
    await prismadb.booking.updateMany({
      where: { userId },
      data: {
        userName: "Deleted user",
        userEmail: "",
        userId: `deleted-${randomUUID()}`,
      },
    });

    await clerkClient.users.deleteUser(userId);

    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.log("Error at /api/account DELETE", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again or contact us." },
      { status: 500 }
    );
  }
}
