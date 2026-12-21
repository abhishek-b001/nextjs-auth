import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const response = NextResponse.json(
      {
        message: "Logout is successful",
        success: true,
      },
      { status: 200 },
    );
    // New Nextjs method.
    (await cookies()).delete("token");

    return response;
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      {
        message: error.message || "something went wrong",
        success: false,
      },
      { status: 500 },
    );
  }
}
