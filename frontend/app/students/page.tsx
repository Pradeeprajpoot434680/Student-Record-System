"use client";

import { Button } from "@/components/ui/button";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// Define the interface for student data
interface Student {
  Std_ID: number;
  Name: string;
  Gender: string;
  Age: number;
  Email: string;
  Phone_no: string;
}

export default function Students() {
  const [students, setStudents] = useState<Student[]>([]);  // Use the Student type
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const router = useRouter();
  const removeStudent = async (id: any) => {
    
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast("No token found");
        return;
      }

      const res = await axios.delete(
        `http://localhost:8080/api/students/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast(res.data.message);
    } catch (error: any) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to delete student");
    }
  };

  const updateStudent = (id: number) => {
    router.push(`/student/update/${id}`);
  };

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const t = localStorage.getItem("token");
        const r = localStorage.getItem("role")
        setToken(t);
        setRole(r);
        if (!t) {
          setError("No token found. Please login.");
          setLoading(false);
          return;
        }

        const res = await fetch("http://localhost:8080/api/students", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${t}`,
          },
        });

        if (!res.ok) {
          const data = await res.json();
          setError(data.message || "Failed to fetch students");
          setLoading(false);
          return;
        }

        const data = await res.json();
        setStudents(data.data);  // TypeScript will know `data.data` is of type Student[]
      } catch (err) {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) return <p className="p-5 text-lg">Loading...</p>;
  if (error)
    return <p className="p-5 text-red-500 text-lg font-semibold">{error}</p>;

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">All Students</h1>

      <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
        <thead className="">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Gender</th>
            <th className="border p-2">Age</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            { role === 'Admin'? 
            <th className="border p-2">Actions</th>:<></>
}
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.Std_ID} className="text-center">
              <td className="border p-2">{s.Std_ID}</td>
              <td className="border p-2">{s.Name}</td>
              <td className="border p-2">{s.Gender}</td>
              <td className="border p-2">{s.Age}</td>
              <td className="border p-2">{s.Email}</td>
              <td className="border p-2">{s.Phone_no}</td>
              <td className="border p-2 flex justify-center space-x-2">
               {role === 'Admin' ? <div>
                 <Button onClick={() => removeStudent(s.Std_ID)} className="bg-red-500 hover:bg-red-600">
                  Remove
                </Button>
                &nbsp; &nbsp;  &nbsp; &nbsp;
                <Button onClick={() => updateStudent(s.Std_ID)} className="bg-blue-500 hover:bg-blue-600">
                  Update
                </Button>
               </div>:<></>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
