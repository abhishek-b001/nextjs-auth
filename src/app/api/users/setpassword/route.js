import User from "@/models/userModel";
import { NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { connectMongo } from "@/dbConfig/dbConfig";

connectMongo();
export async function PUT(request) {
  const reqBody = await request.json();
  const { token, password } = reqBody;
  try {
    const user = await User.findOne({
      forgotPasswordToken: token,
    });

    if (!user) {
      return NextResponse.json(
        {
          message: "Invalid Token",
          success: false,
        },
        { status: 400 },
      );
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    user.password = hashedPassword;
    user.forgotPasswordToken = null;
    user.forgotPasswordTokenExpiry = null;

    await user.save();

    return NextResponse.json(
      {
        message: "Successfully password Reset",
        success: true,
      },
      { status: 202 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: error.message,
        success: false,
      },
      { status: 500 },
    );
  }
}
