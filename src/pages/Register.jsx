import React, { useEffect, useState } from "react";
import axios from "../axios.jsx";
import { useNavigate } from "react-router-dom";
import "../Style/form.css"; // We'll create a stylish form

const Register = () => {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    emailId: "",
    courseName: "",
  });

  const navigate = useNavigate();

  // Fetch courses from backend
  useEffect(() => {
    axios
      .get("/courses")
      .then((res) => setCourses(res.data))
      .catch((err) => console.error("Error fetching courses:", err));
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("/courses/register", null, {
        params: {
          name: formData.name,
          emailId: formData.emailId,
          courseName: formData.courseName,
        },
      })
      .then((res) => {
        alert(res.data); // Success message from backend
        navigate("/"); // Redirect to home page
      })
      .catch((err) => {
        console.error("Error registering student:", err);
        alert("Registration failed. Please try again.");
      });
  };

  return (
    <div className="form-container">
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        {/* Name */}
        <label>Name:</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        {/* Email */}
        <label>Email ID:</label>
        <input
          type="email"
          name="emailId"
          placeholder="Enter your email"
          value={formData.emailId}
          onChange={handleChange}
          required
        />

        {/* Course Dropdown */}
        <label>Course:</label>
        <select
          name="courseName"
          value={formData.courseName}
          onChange={handleChange}
          required
        >
          <option value="">-- Select a course --</option>
          {courses.map((course) => (
            <option key={course.courseId} value={course.courseName}>
              {course.courseName}
            </option>
          ))}
        </select>

        {/* Submit Button */}
        <button type="submit" className="btn">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
