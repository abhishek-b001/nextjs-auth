"use client";

import axios from "axios";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function VerifyEmail() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";

  useEffect(() => {
    if (!token) {
      alert("check email to verify account...");
    }

    const verifyUserEmail = async () => {
      try {
        const response = await axios.post("/api/users/verifyemail", { token });
        if (response.data.success) {
          alert(response.data.message);
        }
      } catch (error) {
        console.log(error);
      }
    };

    verifyUserEmail();
  }, [token]);

  //   user fill form -> email receives having url embed token-> user clicks the link -> redirect to the browser -> we extract that token from url-> pass the request & token to the api -> then api verifies it.

  return (
    <>
      <div className="flex flex-col justify-center items-center min-h-screen bg-black text-white font-bold">
        <h1>
          Token Id: <span className="bg-orange-600 p-3"> {token}</span>
        </h1>
        <h2 className="mt-5 bg-yellow-400  p-3 rounded-[10px] text-black shadow-white shadow-xl">
          Way to Login
          <br />
          <Link href="/login" className="text-blue-500">
            Click Here !
          </Link>
        </h2>
      </div>
    </>
  );
}
