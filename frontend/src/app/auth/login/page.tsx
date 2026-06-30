"use client";

import { loginWithPassword } from "@/actions/users";
import { ASSETS } from "@/constants/assets";
import { Mail, Lock, LogIn } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/useAuthStore";

export default function Login() {
  const { user, setUser, setRefreshPath } = useAuthStore();
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    let isValid = true;
    const newErrors = { email: "", password: "" };

    if (!formData.email) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
      isValid = false;
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
      isValid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      return toast.error("Email and password are required");
    }

    if (!validate()) {
      return toast.error(errors.email || errors.password);
    }

    if (formData.password.length < 8) {
      return toast.error("Wrong Email or Password");
    }

    const result = await loginWithPassword(formData);

    if (result.error) {
      toast.error(result.error);
      console.error(result.error);
      return;
    }
    setUser(result.data);
    toast.success("Login successful");
    setRefreshPath(true);
    router.push("/dashboard");
  };

  return (
  <>
    <form
      onSubmit={handleSubmit}
      className="w-full h-screen max-sm:w-screen mx-auto sm:w-100.5 text-center max-w-120 rounded-2xl relative lg:px-8 px-8 flex flex-col justify-center text-zinc-900 dark:text-zinc-50 transition-colors duration-200"
    >
      {/* Mobile Header Logo */}
      <div className="lg:hidden absolute top-5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-zinc-100 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 p-3 rounded-xl">
        <Image
          src={ASSETS.logo}
          alt="logo-image"
          width={40}
          height={40}
          className="object-contain"
        />
        <span className="text-xl font-medium tracking-tight">Url Shortener</span>
      </div>

      <h1 className="text-3xl mt-10 font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Login
      </h1>

      <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-2">
        Please sign in to continue
      </p>

      {/* Email Input */}
      <div className="mt-6">
        <div className="flex items-center w-full bg-zinc-100 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 focus-within:ring-2 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all">
          <Mail size={16} className="text-zinc-400 dark:text-zinc-500 flex-shrink-0" />
          <input
            type="email"
            name="email"
            placeholder="Email address"
            className="w-full bg-transparent text-zinc-900 dark:text-zinc-50 placeholder-zinc-400 dark:placeholder-zinc-600 border-none outline-none text-sm"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        {errors.email && (
          <p className="text-red-500 dark:text-red-400 text-xs mt-1 text-left pl-6">
            {errors.email}
          </p>
        )}
      </div>

      {/* Password Input */}
      <div className="mt-4">
        <div className="flex items-center w-full bg-zinc-100 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 focus-within:ring-2 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all">
          <Lock size={16} className="text-zinc-400 dark:text-zinc-500 flex-shrink-0" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full bg-transparent text-zinc-900 dark:text-zinc-50 placeholder-zinc-400 dark:placeholder-zinc-600 border-none outline-none text-sm"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        {errors.password && (
          <p className="text-red-500 dark:text-red-400 text-xs mt-1 text-left pl-6">
            {errors.password}
          </p>
        )}
      </div>

      {/* Recovery Option */}
      <div className="mt-4 text-left">
        <button
          type="button"
          className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          Forgot password?
        </button>
      </div>

      {/* Primary Submit Trigger */}
      <button
        type="submit"
        className="mt-6 w-full h-11 rounded-full text-white bg-indigo-600 hover:bg-indigo-500 transition-colors flex items-center justify-center gap-2 font-medium text-sm shadow-sm shadow-indigo-500/10"
      >
        <LogIn size={18} />
        Login
      </button>

      {/* Redirection Footer Link */}
      <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-5 mb-11">
        Don&apos;t have an account?{" "}
        <Link
          href="/auth/register"
          className="font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          Sign up
        </Link>
      </p>
    </form>

    {/* Soft Layout Backdrop Blurs */}
    <div className="fixed inset-0 -z-1 pointer-events-none overflow-hidden">
      <div className="absolute left-1/2 top-20 -translate-x-1/2 w-245 h-115 bg-linear-to-tr from-indigo-500/10 dark:from-indigo-800/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute right-12 bottom-10 w-105 h-55 bg-linear-to-bl from-indigo-500/10 dark:from-indigo-700/15 to-transparent rounded-full blur-2xl" />
    </div>
  </>
);
}
