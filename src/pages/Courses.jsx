import React, { useEffect, useState } from "react";
import axios from "../axios.jsx";
import "../Style/table.css";

const Courses = () => {
  const [courses, setCourses] = useState([]); // Store course data

  // API Call function
  async function apiCall() {
    try {
      const response = await axios.get("/courses");
      setCourses(response.data); // Update state with API data
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  }

  useEffect(() => {
    apiCall();
  }, []);

  return (
    <>
      <h1>Available Courses</h1>
      <div className="table-container">
        {/* Table */}
        {courses.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Course Name</th>
                <th>Instructor</th>
                <th>Duration</th>
              </tr>
            </thead>

            <tbody>
              {courses.map((course) => (
                <tr key={course.courseId}>
                  <td>{course.courseId}</td>
                  <td>{course.courseName}</td>
                  <td>{course.trainer}</td>
                  <td>{course.durationInWeek}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>Loading courses...</p>
        )}

        {/* Manual refresh button */}
        <button className="btn" onClick={apiCall}>
          Reload Courses
        </button>
      </div>
    </>
  );
};

export default Courses;
