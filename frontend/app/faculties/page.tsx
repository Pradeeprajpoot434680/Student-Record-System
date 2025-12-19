'use client';

import { useEffect, useState } from "react";
import axios from "axios";

export interface Faculty {
  Fac_ID: number;
  Name: string;
  Designation: string;
  Email: string;
  Password: string;   
}

export default function FacultiesPage() {
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFaculties = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("No token found. Please login.");
          setLoading(false);
          return;
        }

        const response = await axios.get("http://localhost:8080/api/faculty", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setFaculties(response.data.data); 
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load faculty data.");
      } finally {
        setLoading(false);
      }
    };

    fetchFaculties();
    console.log(faculties);
    
  }, []);

  if (loading) return <div className="p-10 text-xl">Loading...</div>;
  if (error) return <div className="p-10 text-red-500">{error}</div>;

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Faculty Records</h1>

      <p className="text-gray-600 mb-5">Total Faculties: {faculties.length}</p>

      <div className="overflow-x-auto shadow-lg border border-gray-200 rounded-lg">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className=" border-b">
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Designation</th>
              <th className="p-3 text-left">Email</th>
            </tr>
          </thead>

          <tbody>
            {faculties.map((fac) => (
              <tr key={fac.Fac_ID} className="border-b ">
                <td className="p-3">{fac.Fac_ID}</td>
                <td className="p-3">{fac.Name}</td>
                <td className="p-3">{fac.Designation}</td>
                <td className="p-3">{fac.Email}</td>
               
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
