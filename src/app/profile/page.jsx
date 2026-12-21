"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState("nothing");

  const logout = async () => {
    try {
      const response = await axios.get("/api/users/logout");
      if (response.data.success) {
        toast.success("Logout successful");
        router.push("/login");
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    const initData = async () => {
      try {
        const response = await axios.get("/api/users/me");

        let data;
        if (response.data.success) {
          data = response.data.data;
          setData(data);
        } else if (!response.data.success) {
          throw new Error(response.data.message);
        }
      } catch (error) {
        console.log(error);
      }
    };

    initData();
  }, []);

  const getUserDetails = () => {
    // Handling of getting user info response
    if (data?._id) {
      alert("Redirecting you to user details...");
      router.push(`/profile/${data._id}`);
    }
    return;
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-xl">
        <div className="mb-6 flex flex-col items-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-600">
            P
          </div>

          <h1 className="text-center text-3xl font-bold text-gray-900">
            Profile
          </h1>
          <p className="mt-2 text-sm text-gray-500">Your account details</p>
        </div>

        <div className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="mb-1 text-sm font-medium text-gray-500">User ID</p>
          <h2 className="break-all font-medium text-gray-900">
            {data === "nothing" ? (
              "Nothing"
            ) : (
              <Link
                href={`/profile/${data._id}`}
                className="text-blue-600 hover:underline"
              >
                {data._id}
              </Link>
            )}
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={getUserDetails}
            className="w-full cursor-pointer rounded-lg bg-blue-600 py-3 font-semibold text-white transition duration-200 hover:bg-blue-700"
          >
            Get User Details
          </button>

          <button
            onClick={logout}
            className="w-full cursor-pointer rounded-lg border border-red-200 bg-red-50 py-3 font-semibold text-red-600 transition duration-200 hover:bg-red-100"
          >
            Logout
          </button>
        </div>
      </div>
    </main>
  );
}
