import { connectMongo } from "@/dbConfig/dbConfig.js";
import User from "@/models/userModel";
import { NextResponse } from "next/server";

connectMongo();

export async function POST(request) {
  try {
    const reqBody = await request.json();
    console.log("Verify Mail: ", reqBody);
    const { token } = reqBody;

    const user = await User.findOne({
      verifyToken: token,
      verifyTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return NextResponse.json(
        { message: "Session Expired or token Invalid", success: false },
        { status: 400 },
      );
    }

    user.isVerified = true;
    user.verifyToken = undefined;
    user.verifyTokenExpiry = undefined;
    await user.save();

    return NextResponse.json(
      {
        message: "successfully verified",
        success: true,
      },
      {
        status: 202,
      },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
