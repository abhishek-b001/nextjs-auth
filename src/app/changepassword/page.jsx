"use client";

import axios from "axios";
import { useState } from "react";

export default function ChangePassword() {
  const [email, setEmail] = useState("");
  const [valid, setValid] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await axios.post("/api/users/changepassword", {
        email: email.trim(),
      });
      if (response.data.success) {
        setValid(true);
        setEmail("");
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="bg-black text-white flex flex-col justify-center items-center min-h-screen">
        <h1 className="text-3xl m-3">Change Password</h1>
        {!valid ? (
          <form onSubmit={handleSubmit}>
            <input
              className="bg-white p-3 text-black w-75"
              value={email}
              type="email"
              autoComplete="email"
              required
              onChange={(e) => {
                setEmail(e.target.value);
                setErrorMessage("");
              }}
              placeholder="Enter your email"
            />
            <br />
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-green-700 p-3 rounded-2xl m-2 disabled:opacity-50"
            >
              {isSubmitting ? "Sending..." : "Change"}
            </button>
            {errorMessage && (
              <p className="text-red-400" role="alert">
                {errorMessage}
              </p>
            )}
          </form>
        ) : (
          <h2>We sent you link to email for changing the password</h2>
        )}
      </div>
    </>
  );
}
