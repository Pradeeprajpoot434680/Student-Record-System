"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { toast } from "sonner"
import axios from 'axios'
import { useRouter } from "next/navigation";

export default function SignUpFormDemo() {

  const router = useRouter();
  const [role, setRole] = useState("faculty"); 
  const [formData, setFormData] = useState({
  Name: "",
  Designation: "",
  Email: "",
  Password: "",
});


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const url =
      role === "faculty"
        ? "/api/auth/faculty/register"
        : "/api/auth/admin/register";

    try {
     const response = await axios.post(`http://localhost:8080${url}`,formData)
    

      if (!response.data) {
       toast("Error While Sign up");
       return;
      }

     
      toast(`${role} registered successfully`);
      router.push('/signin')
    } catch (error) {
     toast("Error While Sign up");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="shadow-input mx-auto w-full max-w-md rounded-none bg-white p-4 md:rounded-2xl md:p-8 dark:bg-black">
      <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
        Welcome to Aceternity
      </h2>
      <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
        Sign up to create an account.
      </p>

      <form className="my-8" onSubmit={handleSubmit}>
        {/* Role Toggle */}
      <div className="mb-4 flex w-full space-x-4">
        <div className="flex-1">
          <Button
            onClick={() => setRole("faculty")}
            className={cn(
              "w-full", // Make the button take the full width of the container
              role === "faculty" && "bg-blue-600 text-white"
            )}
          >
            Faculty
          </Button>
        </div>

        <div className="flex-1">
          <Button
            onClick={() => setRole("admin")}
            className={cn(
              "w-full", // Same as above, full width for consistent design
              role === "admin" && "bg-blue-600 text-white"
            )}
          >
            Admin
          </Button>
        </div>
      </div>

        {/* Name field */}
        <LabelInputContainer className="mb-4">
          <Label htmlFor="Name">Name</Label>
          <Input
            id="Name"
            name="Name"
            placeholder="Enter your name"
            type="text"
            value={formData.Name}
            onChange={handleChange}
            required
          />
        </LabelInputContainer>

        {/* Faculty only: Designation */}
        {role === "faculty" && (
          <LabelInputContainer className="mb-4">
            <Label htmlFor="Designation">Designation</Label>
            <Input
              id="Designation"
              name="Designation"
              placeholder="Enter your designation"
              type="text"
              value={formData.Designation}
              onChange={handleChange}
            />
          </LabelInputContainer>
        )}

        {/* Email field */}
        <LabelInputContainer className="mb-4">
          <Label htmlFor="Email">Email Address</Label>
          <Input
            id="Email"
            name="Email"
            placeholder="youremail@example.com"
            type="email"
            value={formData.Email}
            onChange={handleChange}
            required
          />
        </LabelInputContainer>

        {/* Password field */}
        <LabelInputContainer className="mb-4">
          <Label htmlFor="Password">Password</Label>
          <Input
            id="Password"
            name="Password"
            placeholder="••••••••"
            type="password"
            value={formData.Password}
            onChange={handleChange}
            required
          />
        </LabelInputContainer>

        {/* Submit button */}
        <div className="pt-2">
        <Button
          className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white "
          type="submit"
        >
          Sign Up &rarr;
        </Button>

        </div>

        <br />
        <Link
          href="/signin"
          className="p-5 text-blue-600 hover:underline"
        >
          Already have an account? Sign in
        </Link>
      </form>

      <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />
    </div>
  );
}

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={cn("flex w-full flex-col space-y-2", className)}>{children}</div>;
};
