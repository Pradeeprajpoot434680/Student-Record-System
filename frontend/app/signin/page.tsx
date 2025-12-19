"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function SignInFormDemo() {
  const router= useRouter();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [role,setRole] = useState("");
  // const checkRole = async () => {
  //   try {
  //     const response = await axios.post('http://localhost:8080/api/auth/checkRole', {
  //      email
  //     });
      

  //     if(response.data.success){
  //       setRole(response.data.role);
  //       return;
  //     }

  //     toast("User does not exist with this email");
  //   } catch (error) {
  //     console.error('Error checking role:', error);
  //   }
  // };

 const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (email === "" || password === "") {
    toast("Fill the fields");
    return;
  }

  // ⬅️ FIX — wait for checkRole to finish
  const roleRes = await axios.post('http://localhost:8080/api/auth/checkRole', { email });

  console.log("Role Response:", roleRes.data);
  localStorage.setItem("role",roleRes.data.role);
  if (!roleRes.data.success) {
    toast("User does not exist with this email");
    return;
  }

  const userRole = roleRes.data.role; // Admin or Faculty

  let url = "";
  if (userRole === "Admin") {
    url = "http://localhost:8080/api/auth/admin/login";
  } else {
    url = "http://localhost:8080/api/auth/faculty/login";
  }

  const res = await axios.post(url, { Email:email, Password:password });

  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
    
    toast("Login Successfully");
    router.push("/");
    return;
  }

  toast.error("Error in logging in");
};


  return (
    <div className="shadow-input mx-auto w-full max-w-md rounded-none bg-white p-4 md:rounded-2xl md:p-8 dark:bg-black">
      <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
        Welcome Back to Student Record
      </h2>
      <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
        Sign in to your account to continue.
      </p>

      <form className="my-8" onSubmit={handleSubmit}>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="email">Email Address</Label>
          <Input onChange={(e)=>setEmail(e.target.value)} id="email" placeholder="youremail@example.com" type="email" required />
        </LabelInputContainer>

        <LabelInputContainer className="mb-8">
          <Label htmlFor="password">Password</Label>
          <Input onChange={(e)=>setPassword(e.target.value)} id="password" placeholder="••••••••" type="password" required />
        </LabelInputContainer>

        <Button
          className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
          type="submit"
        >
          Sign In &rarr;
          <BottomGradient />
        </Button>

        <br />
        <Link
          href="/signup"
          className="p-5 text-blue-600 hover:underline"
        >
          Don't have an account? Sign up
        </Link>
      </form>

      <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />
    </div>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};
