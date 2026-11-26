"use client";

import { useActionState } from "react";
import { loginAction } from "@/actions/auth";

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] px-4">
      <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-lg shadow-slate-200/60 p-8">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-blue-600 text-white font-bold text-lg flex items-center justify-center mx-auto mb-3 shadow-sm">
            FP
          </div>
          <h3 className="text-2xl font-bold text-slate-900">FasilitiCare</h3>
          <p className="text-slate-500 text-sm mt-1">
            Silakan masuk ke akun Anda
          </p>
        </div>

        {state?.error && (
          <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {state.error}
          </div>
        )}

        <form action={formAction} className="space-y-4">
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              required
              autoFocus
              placeholder="Masukkan username"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 outline-none transition text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 outline-none transition text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-xl shadow-sm transition cursor-pointer mt-2"
          >
            {isPending ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <div className="text-center mt-5">
          <small className="text-slate-400 text-xs">
            Lupa password? Hubungi Admin
          </small>
        </div>
      </div>
    </div>
  );
}
