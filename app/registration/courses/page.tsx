"use client";

import { useState } from "react";

const coursesList = [
  "Computer Science",
  "Marketing Management",
  "Management",
  "Accounting",
  "Information Technology",
];

export default function CourseRegistration() {
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);

  const handleSelect = (course: string) => {
    if (selectedCourses.includes(course)) {
      setSelectedCourses(selectedCourses.filter((c) => c !== course));
    } else {
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #2563EB, #1E3A8A)",
    fontFamily: "Arial, sans-serif",
  };

  const cardStyle = {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    width: "400px",
  };

  const titleStyle = {
    textAlign: "center" as const,
    marginBottom: "20px",
    color: "#1E3A8A",
  };

  const courseItemStyle = {
    marginBottom: "10px",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #3B82F6",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#2563EB",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "15px",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>Course Registration</h1>

        {coursesList.map((course) => (
          <div key={course} style={courseItemStyle}>
            <label>
              <input
                type="checkbox"
                checked={selectedCourses.includes(course)}
                onChange={() => handleSelect(course)}
              />
              {" "}
              {course}
            </label>
          </div>
        ))}

        <h3 style={{ marginTop: "20px", color: "#1E3A8A" }}>
          Selected Courses:
        </h3>

        <ul>
          {selectedCourses.length > 0 ? (
            selectedCourses.map((c) => <li key={c}>{c}</li>)
          ) : (
            <p>No courses selected</p>
          )}
        </ul>

        <button
          style={buttonStyle}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#1D4ED8")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#2563EB")}
        >
          Submit Courses
        </button>
      </div>
    </div>
  );
}
