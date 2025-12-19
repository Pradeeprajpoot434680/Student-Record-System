"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";

export default function StudentEnrollmentsPage() {
  const [data, setData] = useState<any[]>([]);
  const [token, setToken] = useState<string | null>(null);

  const fetchEnrollments = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/enroll",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setData(response.data);
    } catch (error) {
      console.error(error);
    }
  };

const removeEnrollment = async (enroll: {
  Std_ID: number;
  Course_ID: string;
  Sem_ID: number;
}) => {

  if (!confirm("Remove this enrollment?")) return;

  try {
    await axios.delete(
      "http://localhost:8080/api/enroll",
      {
        data: {
          Std_ID: enroll.Std_ID,
          Course_ID: enroll.Course_ID,
          Sem_ID: enroll.Sem_ID,
        },
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    toast("Enrollment removed!");
    fetchEnrollments();
  } catch (error) {
    console.error(error);
    toast("Error removing enrollment");
  }
};



  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, []);

  useEffect(() => {
    if (token) fetchEnrollments();
  }, [token]);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Student Enrollments</h1>

      <div className="space-y-6">
        {data.map((stu) => (
          <div
            key={stu.Std_ID}
            className="border rounded-xl p-5 shadow bg-white dark:bg-gray-900"
          >
            {/* Student Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">{stu.Name}</h2>
                <p className="text-gray-600 dark:text-gray-400">{stu.Email}</p>
              </div>

              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                {stu.enrollments.length} Enrollments
              </span>
            </div>

            {/* Enrollment List */}
            <div className="mt-4 space-y-3">
              {stu.enrollments.length > 0 ? (
                stu.enrollments.map((en:any) => (
                  <div
                    key={en.Enroll_ID}
                    className="p-4 rounded-lg border bg-gray-50 dark:bg-gray-800 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold text-lg">
                        {en.Title} ({en.Course_ID})
                      </p>
                      <p className="text-sm text-gray-500">
                        Credits: {en.Credits} | {en.Course_Type}
                      </p>
                    </div>
                <button 
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                onClick={() => removeEnrollment({
                    Std_ID: stu.Std_ID,          // Use 'stu' for the student object
                    Course_ID: en.Course_ID,     // Use 'en' for the enrollment object
                    Sem_ID: en.Sem_ID            // Use 'en' for the enrollment object
                })}
                >
                Remove
                </button>

                  </div>
                ))
              ) : (
                <p className="text-gray-500">No enrollments</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
