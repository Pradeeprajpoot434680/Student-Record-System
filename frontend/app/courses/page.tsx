"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState<any[]>([]); // Explicitly define as an array

  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [selectedCourse, setSelectedCourse] = useState<any>(null);

  const [token, setToken] = useState<string | null>(null);
  const [role,setRole] = useState<string | null>(null);
  const fetchCourses = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/courses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCourses(response.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    } finally {
      setLoading(false);
    }
  };

const fetchStudents = async () => {
  try {
    const response = await axios.get("http://localhost:8080/api/students", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // Make sure to access the `data` field which contains the array
    if (response.data && Array.isArray(response.data.data)) {
      setStudents(response.data.data); // Access the 'data' field of the response
    } else {
      console.error("Error: Students data is not an array or is missing");
    }
  } catch (error) {
    console.error("Error fetching students:", error);
  }
};


  const openEnrollModal = async (course: any) => {
    setSelectedCourse(course);
    await fetchStudents();
    setShowModal(true);
  };

  const enrollStudent = async (Std_ID: number) => {
    try {
      await axios.post(
        "http://localhost:8080/api/enroll",
        {
          Std_ID,
          Course_ID: selectedCourse.Course_ID,
          Sem_ID: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast("Student Enrolled Successfully!");
      setShowModal(false);
    } catch (error: any) {
      console.error(error);
      toast(error.response?.data?.message || "Enroll failed!");
    }
  };

  useEffect(() => {
    const t = localStorage.getItem("token");
    const r = localStorage.getItem('role');
    setToken(t);
    setRole(r);
  }, []); // The empty dependency array ensures this runs only once, after the component mounts

  useEffect(() => {
    if (token) {
      setLoading(true); // Start loading
      fetchCourses(); // Fetch courses when token is set
    }
  }, [token]); // Only run this effect when the token changes

  if (loading) {
    return (
      <div className="text-center text-xl p-10">
        Loading courses...
      </div>
    );
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">All Courses</h1>

      {/* COURSES GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course: any) => (
          <div
            key={course.Course_ID}
            className="border p-5 rounded-xl shadow bg-white dark:bg-gray-900"
          >
            <h2 className="text-xl font-bold mb-2">{course.Title}</h2>

            <p><strong>Course ID:</strong> {course.Course_ID}</p>
            <p><strong>Credits:</strong> {course.Credits}</p>
            <p><strong>Type:</strong> {course.Course_Type}</p>

           {role === 'Admin'? <button
              onClick={() => openEnrollModal(course)}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Enroll Student
            </button>:<></>}
          </div>
        ))}
      </div>

 {/* ENROLL MODAL */}
{role === "Admin" && showModal && (
  <div className="fixed inset-0 flex justify-center items-center bg-black/50 backdrop-blur-sm p-4">
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl w-[450px] shadow-2xl border border-gray-200 dark:border-gray-700">
      
      {/* Title */}
      <h2 className="text-2xl font-bold mb-3 text-center">
        Enroll in  
        <span className="text-blue-600 ml-2">{selectedCourse.Title}</span>
      </h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search student..."
        className="w-full mb-3 px-3 py-2 border rounded-lg bg-gray-100 dark:bg-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => {
          const filtered = students.filter((stu) =>
            stu.Name.toLowerCase().includes(e.target.value.toLowerCase())
          );
          setStudents(filtered.length ? filtered : students);
        }}
      />

      <p className="mb-2 font-semibold text-gray-700 dark:text-gray-300">
        Select a Student:
      </p>

      {/* Student List */}
      <div className="max-h-64 overflow-y-auto space-y-3 pr-2 custom-scroll">
        {students.length > 0 ? (
          students.map((stu: any) => (
            <div
              key={stu.Std_ID}
              className="p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 shadow hover:shadow-md cursor-pointer transition-all"
              onClick={() => enrollStudent(stu.Std_ID)}
            >
              <div className="flex items-center gap-3">
                {/* Profile Icon */}
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
                  {stu.Name.charAt(0)}
                </div>

                {/* Info */}
                <div>
                  <p className="text-lg font-semibold">{stu.Name}</p>
                  <p className="text-sm text-gray-500">{stu.Email}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center py-3 text-gray-500">No students available</p>
        )}
      </div>

      {/* Close Button */}
      <button
        className="mt-5 w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow"
        onClick={() => setShowModal(false)}
      >
        Close
      </button>
    </div>
  </div>
)}

    </div>
  );
}
