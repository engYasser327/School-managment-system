import React, { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../ApiContext";
// import { useAuth } from "../context/AuthContext";

const LoginForm = () => {
  const { authData, setAuthData } = useAuth();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  // INPUT HANDLER
  const handleChange = (e) => {
    setAuthData({
      ...authData,
      [e.target.name]: e.target.value,
    });
  };
  setAuthData({
    username: "",
    password: "",
  });

  // LOGIN
  const handleSignin = async (e) => {
    e.preventDefault();

    if (!authData.username || !authData.password) {
      setMessage("Enter username/email + password");
      return;
    }
    setLoading(true);
   

    try {
      const res = await axios.post("https://localhost:7224/api/Users/login", {
        username: authData.username,
        email: authData.username, // same input supports both
        password: authData.password,
      });
      navigate("/Dashboard");
      toast.success("Login successful");

      console.log(res.data.user);

      if (res.data?.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }
    } catch (error) {
      setMessage(error.response?.data || "Login failed");
    } finally { 
      setTimeout(() => {
         setLoading(false);
      }, 2000);
     
    }
  };

  return (
    <div>
      <Toaster position="top-right" reverseOrder={false} />

      <div className="flex items-center justify-center h-full bg-white px-12 py-8 mt-8 lg:mt-0">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold text-slate-900">
            Sign in to your account
          </h1>

          <p className="text-gray-500 mt-2">
            Enter your credentials to continue
          </p>

          <form className="mt-8 space-y-6" onSubmit={handleSignin}>
            {/* Username */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Username or Email
              </label>

              <input
                type="text"
                name="username"
                value={authData.username}
                onChange={handleChange}
                placeholder="Enter username or emial.."
                className="w-full h-12 rounded-2xl border border-gray-300 px-4 outline-none"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={authData.password}
                  onChange={handleChange}
                  placeholder="********"
                  className="w-full h-12 rounded-2xl border border-gray-300 px-4 pr-12 outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  👁️
                </button>
              </div>
            </div>

            <p className="text-red-600 font-semibold">{message && message}</p>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-14 rounded-xl bg-linear-to-r from-blue-600 to-green-500 text-white font-semibold text-lg"
            >
              {loading ? "Signing in...." : "🔒 Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
