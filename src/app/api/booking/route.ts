import connectDb from "@/lib/connectDB";
import Booking from "@/models/booking";
import transporter from "@/lib/sendEmail";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const {
      fullName,
      email,
      phone,
      nationality,
      guests,
      checkIn,
      checkOut,
      rooms,
    } = await req.json();

    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !nationality?.trim() ||
      !checkIn ||
      !checkOut ||
      guests == null ||
      rooms == null
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill in all required fields",
        },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address",
        },
        { status: 400 }
      );
    }

    if (
      !Number.isInteger(Number(guests)) ||
      !Number.isInteger(Number(rooms)) ||
      Number(guests) < 1 ||
      Number(rooms) < 1
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Guests and rooms must be at least 1",
        },
        { status: 400 }
      );
    }

    const arrival = new Date(checkIn);
    const departure = new Date(checkOut);

    if (
      Number.isNaN(arrival.getTime()) ||
      Number.isNaN(departure.getTime()) ||
      departure <= arrival
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Check-out must be after check-in",
        },
        { status: 400 }
      );
    }

    await connectDb();

    await Booking.create({
      fullName: fullName.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      nationality: nationality.trim(),
      guests: Number(guests),
      checkIn: arrival,
      checkOut: departure,
      rooms: Number(rooms),
    });

    const senderEmail = process.env.EMAIL_USER?.trim();
    const recipientOwnerEmail =
      process.env.OWNER_EMAIL?.trim() || senderEmail;

    if (!senderEmail || !recipientOwnerEmail) {
      console.error("Missing email env vars:", {
        hasEmailUser: Boolean(senderEmail),
        hasOwnerEmail: Boolean(process.env.OWNER_EMAIL?.trim()),
      });

      return NextResponse.json(
        {
          success: true,
          message: "Booking saved, but email configuration is missing",
          emailStatus: {
            ownerEmailSent: false,
            guestEmailSent: false,
          },
        },
        { status: 201 }
      );
    }

    const ownerEmail = `
New ChigDil Homestay Booking

Guest Name: ${fullName.trim()}
Email: ${cleanEmail}
Phone: ${phone.trim()}
Nationality: ${nationality.trim()}
Guests: ${Number(guests)}
Rooms: ${Number(rooms)}
Check-in: ${arrival.toDateString()}
Check-out: ${departure.toDateString()}
Please contact the guest to confirm the booking.
Best Regards,
ChigDil Homestay
`;

    const guestEmail = `
Thank you for being in touch. We will respond soon.
Best Regards,
ChigDil Homestay
`;

    const emailResults = await Promise.allSettled([
      transporter.sendMail({
        from: senderEmail,
        to: recipientOwnerEmail,
        subject: "New Booking - ChigDil Homestay",
        text: ownerEmail,
      }),

      transporter.sendMail({
        from: senderEmail,
        to: cleanEmail,
        subject: "Thank You for Contacting ChigDil Homestay",
        text: guestEmail,
      }),
    ]);

    const ownerEmailSent = emailResults[0].status === "fulfilled";
    const guestEmailSent = emailResults[1].status === "fulfilled";

    if (emailResults[0].status === "rejected") {
      console.error("Owner email failed:", emailResults[0].reason);
    }

    if (emailResults[1].status === "rejected") {
      console.error("Guest email failed:", emailResults[1].reason);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Booking submitted successfully",
        emailStatus: {
          ownerEmailSent,
          guestEmailSent,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Booking error:", error);
    const details =
      error instanceof Error ? error.message : "Failed to submit booking";

    return NextResponse.json(
      {
        success: false,
        message: details,
      },
      { status: 500 }
    );
  }
}