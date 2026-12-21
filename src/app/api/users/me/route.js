import { connectMongo } from "@/dbConfig/dbConfig";
import { getTokenData } from "@/helpers/getTokenData";
import User from "@/models/userModel";
import { NextResponse as response } from "next/server";

connectMongo();

export const GET = async (request) => {
  try {
    const userId = await getTokenData(request);

    const userData = await User.findOne({ _id: userId }).select("-password");

    return response.json(
      {
        message: "Successfully got user details",
        success: true,
        data: userData,
      },
      { status: 202 },
    );
  } catch (error) {
    console.log(error);
    return response.json(
      { message: error.message || "something went wrong", success: false },
      { status: 500 },
    );
  }
};
