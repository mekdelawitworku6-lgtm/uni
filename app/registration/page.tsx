"use client";

import { useState, ChangeEvent, FormEvent } from "react";

interface FormData {
  name: string;
  email: string;
  password: string;
  course: string;
}

export default function RegistrationPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    course: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    setSubmitted(true);
  };

  const containerStyle = {
    maxWidth: "500px",
    margin: "50px auto",
    padding: "30px",
    border: "2px solid #1E40AF",
    borderRadius: "10px",
    backgroundColor: "#E0F2FE",
    color: "#1E3A8A"
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "5px",
    border: "1px solid #1E40AF",
    borderRadius: "5px"
  };

  const buttonStyle = {
    padding: "10px 20px",
    backgroundColor: "#1E40AF",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: "center" }}>Student Registration</h1>

      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required style={inputStyle} /><br /><br />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required style={inputStyle} /><br /><br />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required style={inputStyle} /><br /><br />

          <select name="course" value={formData.course} onChange={handleChange} required style={inputStyle}>
            <option value="">Select Course</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Marketing">Marketing Management</option>
            <option value="Management">Management</option>
          </select><br /><br />

          <button type="submit" style={buttonStyle}>Register</button>
        </form>
      ) : (
        <div style={{ textAlign: "center" }}>
          <h2>Registration Successful!</h2>
          <p>{formData.name}</p>
        </div>
      )}
    </div>
  );
}