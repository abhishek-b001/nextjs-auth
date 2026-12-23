"use client";

import axios from "axios";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function SetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const passwordsMatch =
    confirmPassword.length === 0 || password === confirmPassword;

  const token = searchParams.get("token") || "";

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!token) {
      setMessage("Invalid or missing reset token.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    try {
      const response = await axios.put("/api/users/setpassword", {
        password,
        token,
      });

      if (response.data.success) {
        alert("Password reset successfully");
        router.push("/login");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong",
      );
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-xl">
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">
          Set a new password
        </h1>
        <p className="mb-6 text-center text-sm text-gray-500">
          Choose a new password for your account.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="font-medium text-gray-700">
              New password
            </label>
            <input
              autoComplete="new-password"
              className="rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-black transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              id="password"
              minLength={8}
              onChange={(event) => {
                setPassword(event.target.value);
                setMessage("");
              }}
              placeholder="Enter a new password"
              required
              type="password"
              value={password}
            />
            <span className="text-xs text-gray-500">
              Use at least 8 characters.
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="confirmPassword"
              className="font-medium text-gray-700"
            >
              Confirm new password
            </label>
            <input
              autoComplete="new-password"
              aria-invalid={!passwordsMatch}
              aria-describedby={
                !passwordsMatch ? "password-mismatch" : undefined
              }
              className="rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-black transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              id="confirmPassword"
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                setMessage("");
              }}
              placeholder="Re-enter your new password"
              required
              type="password"
              value={confirmPassword}
            />
            {!passwordsMatch && (
              <span
                className="text-sm text-red-600"
                id="password-mismatch"
                role="alert"
              >
                Passwords do not match.
              </span>
            )}
          </div>

          <button
            className="cursor-pointer rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2"
            type="submit"
          >
            Reset password
          </button>

          {message && (
            <p className="text-center text-sm text-gray-600" role="status">
              {message}
            </p>
          )}
        </form>

        <div className="mt-6 border-t border-gray-200 pt-4 text-center">
          <Link
            className="text-sm font-medium text-blue-600 hover:underline"
            href="/login"
          >
            Back to login
          </Link>
        </div>
      </section>
    </main>
  );
}
