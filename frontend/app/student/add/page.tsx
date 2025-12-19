"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";

export default function AddStudentPage() {
  const [form, setForm] = useState({
    Name: "",
    Gender: "",
    Age: "",
    Admission_Date: "",
    DOB: "",
    Email: "",
    Phone_no: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setMessage("No token found. Please login.");
        setLoading(false);
        return;
      }

      const response = await axios.post(
        "http://localhost:8080/api/students",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if(response.data){
          setMessage(response.data.message);
        toast("Student registration successfully")
        return;
      }

      setForm({
        Name: "",
        Gender: "",
        Age: "",
        Admission_Date: "",
        DOB: "",
        Email: "",
        Phone_no: "",
      });
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Failed to add student");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10 max-w-xl mx-auto border rounded-2xl">
      <h1 className="text-3xl font-bold mb-6">Add New Student</h1>

      {message && (
        <div className="mb-4 p-3 border rounded">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 shadow-lg rounded-xl">

        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            name="Name"
            value={form.Name}
            onChange={handleChange}
            required
           className="w-full border p-2 rounded 
               bg-white text-black 
               dark:bg-gray-800 dark:text-white 
               dark:border-gray-600 
               dark:focus:bg-gray-700"
  
          />
        </div>

      <div>
  <label className="block mb-1 font-medium">Gender</label>
  <select
    name="Gender"
    value={form.Gender}
    onChange={handleChange}
    className="w-full border p-2 rounded 
               bg-white text-black 
               dark:bg-gray-800 dark:text-white 
               dark:border-gray-600 
               dark:focus:bg-gray-700"
  >
    <option value="">Select Gender</option>
    <option value="M">Male</option>
    <option value="F">Female</option>
  </select>
</div>


        <div>
          <label className="block mb-1 font-medium">Age</label>
          <input
            type="number"
            name="Age"
            value={form.Age}
            onChange={handleChange}
            className="w-full border p-2 rounded 
               bg-white text-black 
               dark:bg-gray-800 dark:text-white 
               dark:border-gray-600 
               dark:focus:bg-gray-700"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Admission Date</label>
          <input
            type="date"
            name="Admission_Date"
            value={form.Admission_Date}
            onChange={handleChange}
            required
              className="w-full border p-2 rounded 
               bg-white text-black 
               dark:bg-gray-800 dark:text-white 
               dark:border-gray-600 
               dark:focus:bg-gray-700"
            
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Date Of Birth</label>
          <input
            type="date"
            name="DOB"
            value={form.DOB}
            onChange={handleChange}
              className="w-full border p-2 rounded 
               bg-white text-black 
               dark:bg-gray-800 dark:text-white 
               dark:border-gray-600 
               dark:focus:bg-gray-700"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            name="Email"
            value={form.Email}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded 
               bg-white text-black 
               dark:bg-gray-800 dark:text-white 
               dark:border-gray-600 
               dark:focus:bg-gray-700"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Phone Number</label>
          <input
            type="text"
            name="Phone_no"
            value={form.Phone_no}
            onChange={handleChange}
            className="w-full border p-2 rounded 
               bg-white text-black 
               dark:bg-gray-800 dark:text-white 
               dark:border-gray-600 
               dark:focus:bg-gray-700"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 bg-blue-600 rounded hover:bg-blue-700"
        >
          {loading ? "Adding..." : "Add Student"}
        </button>
      </form>
    </div>
  );
}
