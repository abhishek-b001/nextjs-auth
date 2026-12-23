import { connectMongo } from "@/dbConfig/dbConfig";
import { sendEmail } from "@/helpers/sendEmail";
import User from "@/models/userModel";
import { NextResponse } from "next/server";

connectMongo();
export async function POST(request) {
  try {
    const reqBody = await request.json();
    const { email } = reqBody;

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        {
          message: "User doesnot Exist",
          success: false,
        },
        { status: 400 },
      );
    }

    await sendEmail({
      email,
      emailType: "RESET",
      userId: user._id,
    });

    return NextResponse.json(
      { message: "Email sent Successfully", success: true },
      { status: 202 },
    );
  } catch (error) {
    console.log(error.message || "something went wrong");
    return NextResponse.json(
      { message: error.message || "Something went wrong", success: false },
      { status: 500 },
    );
  }
}
