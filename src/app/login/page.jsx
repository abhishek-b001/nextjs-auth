"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const initialUser = { email: "", password: "" };

  const [loading, setLoading] = useState(false);

  const [user, setUser] = useState(initialUser);

  const [buttonDisable, setButtonDisable] = useState(false);

  const onLogin = async (e) => {
    e.preventDefault();
    if (!user.email || !user.password) {
      alert("Enter the Fields!");
      return;
    }
    setLoading(true);
    try {
      //
      const response = await axios.post("/api/users/login", user);
      if (response.data.success) {
        router.push("/profile");
      } else {
        throw new Error(response.data.message);
      }
      //
    } catch (err) {
      console.log(err.response.data.message || "something went wrong");
    } finally {
      setLoading(false);
      setUser(initialUser);
    }
  };

  useEffect(() => {
    const fieldFn = () => {
      if (user.email.length > 0 && user.password.length > 0) {
        setButtonDisable(false);
      } else {
        setButtonDisable(true);
      }
    };

    fieldFn();
  }, [user]);

  return (
    <>
      <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-xl">
          <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">
            {loading ? "Processing" : "Login"}
          </h1>

          <p className="mb-6 text-center text-sm text-gray-500">
            Welcome back to your account
          </p>

          <hr className="mb-6 border-gray-200" />
          <form onSubmit={(e) => onLogin(e)} action="">
            <label
              htmlFor="email"
              className="mb-2 block font-medium text-gray-700"
            >
              Email
            </label>
            <input
              className="mb-5 w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-black transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              id="email"
              type="text"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              placeholder="Enter email"
            />

            <label
              htmlFor="password"
              className="mb-2 block font-medium text-gray-700"
            >
              Password
            </label>
            <input
              className="mb-5 w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-black transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              id="password"
              type="password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              placeholder="Enter password"
            />

            <button
              type="submit"
              className={`w-full rounded-lg py-3 font-semibold text-white transition duration-200 cursor-pointer ${
                buttonDisable
                  ? "disable bg-blue-400"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              Login here
            </button>
          </form>

          <div className="flex justify-center gap-2 mt-6 border-t border-gray-200 pt-4 text-center">
            <Link
              href="/changepassword"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Forgot Password?
            </Link>
            <Link
              href="/signup"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Visit Signup page
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
