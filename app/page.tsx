"use client";

import Link from "next/link";

export default function Home() {
  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #2563EB, #1E3A8A)",
    fontFamily: "Arial, sans-serif"
  };

  const cardStyle = {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center" as const,
    width: "350px"
  };

  const titleStyle = {
    marginBottom: "20px",
    color: "#1E3A8A"
  };

  const linkStyle = {
    display: "block",
    padding: "12px",
    margin: "10px 0",
    backgroundColor: "#2563EB",
    color: "white",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold"
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>🎓 Student Portal</h1>

        <Link
          href="/registration"
          style={linkStyle}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#1D4ED8")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#2563EB")}
        >
          Registration
        </Link>

        <Link
          href="/registration/courses"
          style={linkStyle}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#1D4ED8")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#2563EB")}
        >
          Course Registration
        </Link>
      
      </div>
    </div>
  );
}
