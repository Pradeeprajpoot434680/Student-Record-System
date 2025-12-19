"use client";

import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // Using `next/navigation` for navigation
import { toast } from "sonner";
import { useParams } from "next/navigation";

// Define the interface for student data
interface Student {
  Std_ID: number;
  Name: string;
  Gender: string;
  Age: number;
  Email: string;
  Phone_no: string;
  Admission_Date: string;
  DOB: string;
}

export default function UpdateStudent() {
  const params = useParams();
  const id = params.id; // '2'

  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [token, setToken] = useState<string | null>(null);

  const [formData, setFormData] = useState<Student>({
    Std_ID: 0,
    Name: "",
    Gender: "",
    Age: 0,
    Email: "",
    Phone_no: "",
    Admission_Date: "",
    DOB: "",
  });

  const router = useRouter();

  // Fetch student details on page load
  useEffect(() => {
    const fetchStudent = async () => {
      const t = localStorage.getItem("token");
      setToken(t);

      if (!t) {
        setError("No token found. Please login.");
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`http://localhost:8080/api/students/${id}`);
        console.log(res.data);
        
        setStudent(res.data.student); // Assuming `student` is the key holding the student data
        setFormData(res.data.student); // Populate the form with the student data
        setLoading(false);

      } catch (err) {
        setError("Something went wrong");
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      toast("No token found");
      return;
    }

    try {
      const res = await axios.put(
        `http://localhost:8080/api/students/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast(res.data.message);
      router.push("/"); // Redirect to students list after successful update
    } catch (error: any) {
      toast(error.response?.data?.message || "Failed to update student");
    }
  };

  if (loading) return <p className="p-5 text-lg">Loading...</p>;
  if (error) return <p className="p-5 text-red-500 text-lg font-semibold">{error}</p>;

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">Update Student</h1>

      {student && (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Input */}
          <div className="flex flex-col">
            <label htmlFor="Name" className="mb-2">Name</label>
            <input
              type="text"
              name="Name"
              id="Name"
              value={formData.Name}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />
          </div>

          {/* Gender Input */}
          <div className="flex flex-col">
            <label htmlFor="Gender" className="mb-2">Gender</label>
            <input
              type="text"
              name="Gender"
              id="Gender"
              value={formData.Gender}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />
          </div>

          {/* Age Input */}
          <div className="flex flex-col">
            <label htmlFor="Age" className="mb-2">Age</label>
            <input
              type="number"
              name="Age"
              id="Age"
              value={formData.Age}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />
          </div>

          {/* Email Input */}
          <div className="flex flex-col">
            <label htmlFor="Email" className="mb-2">Email</label>
            <input
              type="email"
              name="Email"
              id="Email"
              value={formData.Email}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />
          </div>

          {/* Phone Number Input */}
          <div className="flex flex-col">
            <label htmlFor="Phone_no" className="mb-2">Phone Number</label>
            <input
              type="text"
              name="Phone_no"
              id="Phone_no"
              value={formData.Phone_no}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />
          </div>

          {/* Admission Date Input */}
          <div className="flex flex-col">
            <label htmlFor="Admission_Date" className="mb-2">Admission Date</label>
            <input
              type="date"
              name="Admission_Date"
              id="Admission_Date"
              value={formData.Admission_Date.split("T")[0]} // Only display date (not the time part)
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />
          </div>

          {/* Date of Birth Input */}
          <div className="flex flex-col">
            <label htmlFor="DOB" className="mb-2">Date of Birth</label>
            <input
              type="date"
              name="DOB"
              id="DOB"
              value={formData.DOB.split("T")[0]} // Only display date (not the time part)
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />
          </div>

          <Button type="submit" className="bg-blue-500 hover:bg-blue-600">
            Update Student
          </Button>
        </form>
      )}
    </div>
  );
}
