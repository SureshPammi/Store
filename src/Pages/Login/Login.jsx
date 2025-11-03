import React from "react";

export default function Login() {
  return (
    <div className="flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
        {/* Header */}
        <h2 className="text-2xl font-bold text-center text-gray-900">
          Login to <span className="text-orange-500">My Store</span>
        </h2>
        <p className="mt-2 text-sm text-gray-600 text-center">
          Welcome back! Please enter your details.
        </p>

        {/* Form */}
        <form onSubmit="" className="mt-6 space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              value="email"
              onChange=""
              required
              placeholder="you@example.com"
              className="mt-1 w-full px-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              value="password"
              onChange=""
              required
              placeholder="••••••••"
              className="mt-1 w-full px-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
            />
          </div>

          {/* Remember Me + Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
              />
              Remember me
            </label>
            <a href="#" className="text-orange-500 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-2 rounded-lg font-medium hover:bg-orange-600 transition"
          >
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div className="mt-6 flex items-center">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="px-3 text-gray-400 text-sm">OR</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Social Login */}
        <div className="mt-6 flex gap-3">
          <button className="w-1/2 border py-2 rounded-lg hover:bg-gray-50 flex items-center justify-center">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5 mr-2"
            />
            Google
          </button>
          <button className="w-1/2 border py-2 rounded-lg hover:bg-gray-50 flex items-center justify-center">
            <img
              src="https://www.svgrepo.com/show/512120/facebook-176.svg"
              alt="Facebook"
              className="w-5 h-5 mr-2"
            />
            Facebook
          </button>
        </div>

        {/* Footer */}
        <p className="mt-6 text-sm text-center text-gray-600">
          Don’t have an account?
          <a href="#" className="text-orange-500 font-medium hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
