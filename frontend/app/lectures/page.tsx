'use client';

import React, { useEffect, useState } from "react";
import axios from "axios";

type Lecture = {
  Lecture_ID: number;
  Course_ID: string;
  Sem_ID: number;
  Lecture_Date: string;
  Lecture_Time: string;
  Topic: string | null;
};

const LecturesPage = () => {
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  // Fetch lectures from the server
  const fetchLectures = async () => {
    if (!token) {
      console.error("Token is missing");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get("http://localhost:8080/api/lectures", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setLectures(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  // Get token from localStorage on component mount
  useEffect(() => {
    const t = localStorage.getItem("token");
    if (t) {
      setToken(t); // Set token if found
    } else {
      setLoading(false); // If no token, stop loading
    }
  }, []); 

  // Fetch lectures when token is available
  useEffect(() => {
    if (token) {
      fetchLectures();
    }
  }, [token]); 

  if (loading) {
    return <h2 className="text-center mt-10">Loading lectures...</h2>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-5">All Lectures</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lectures.map((lec) => (
          <div
            key={lec.Lecture_ID}
            className="p-4 border rounded-lg shadow"
          >
            <h2 className="text-xl font-semibold mb-2">
              Lecture #{lec.Lecture_ID}
            </h2>

            <p><strong>Course:</strong> {lec.Course_ID}</p>
            <p><strong>Semester:</strong> {lec.Sem_ID}</p>
            <p><strong>Date:</strong> {lec.Lecture_Date}</p>
            <p><strong>Time:</strong> {lec.Lecture_Time}</p>
            <p><strong>Topic:</strong> {lec.Topic || "No Topic"}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LecturesPage;
