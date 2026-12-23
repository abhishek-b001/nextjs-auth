"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function SignUp() {
  const router = useRouter();

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const buttonDisable =
    !user.username.trim() || !user.email.trim() || !user.password || loading;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (buttonDisable) return;

    setLoading(true);

    try {
      const response = await axios.post("/api/users/signup", user);

      if (response.data.success) {
        alert("Account created successfully");
        router.push("/login");
      } else {
        alert(response.data.message || "Unable to create your account.");
      }
    } catch (error) {
      console.error("Signup failed:", error);
      alert(
        error.response?.data?.message ||
          "Unable to create your account. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-xl">
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">
          {loading ? "Processing..." : "Sign Up"}
        </h1>

        <p className="mb-6 text-center text-sm text-gray-500">
          Create your account to get started
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="username" className="font-medium text-gray-700">
              Username
            </label>
            <input
              value={user.username}
              type="text"
              id="username"
              placeholder="Enter username"
              autoComplete="username"
              required
              onChange={(e) => setUser({ ...user, username: e.target.value })}
              className="rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-black transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-medium text-gray-700">
              Email
            </label>
            <input
              value={user.email}
              type="email"
              id="email"
              placeholder="Enter email"
              autoComplete="email"
              required
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              className="rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-black transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="font-medium text-gray-700">
              Password
            </label>
            <input
              value={user.password}
              type="password"
              id="password"
              placeholder="Enter password"
              autoComplete="new-password"
              required
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              className="rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-black transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <button
            type="submit"
            disabled={buttonDisable}
            className={`rounded-lg py-3 font-semibold text-white transition duration-200 ${
              buttonDisable
                ? "cursor-not-allowed bg-blue-400"
                : "cursor-pointer bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Processing..." : "Sign Up here"}
          </button>
        </form>

        <div className="mt-6 border-t border-gray-200 pt-4 text-center">
          <Link
            href="/login"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            Visit Login Page
          </Link>
        </div>
      </div>
    </div>
  );
}
