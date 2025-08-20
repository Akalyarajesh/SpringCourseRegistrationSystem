import axios from "../axios.jsx";
import { useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";

const Students = () => {
  const [students, setStudents] = useState([]);
  const { user } = useContext(AuthContext);

  // async function apiCall() {
  //   try {
  //     const response = await axios.get("/admin/courses-enrolled", {
  //       auth: {
  //         username: user.username,
  //         password: user.password,
  //       },
  //     }); // API endpoint for student list
  //     setStudents(response.data); // store API data in state
  //   } catch (error) {
  //     console.error("Error fetching students:", error);
  //   }
  // }

  // useEffect(() => {
  //   apiCall();
  // }, [user]);

  const apiCall = async () => {
    try {
      const res = await axios.get("/admin/courses-enrolled", {
        auth: {
          username: user.username,
          password: user.password,
        },
      });
      setStudents(res.data);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };
  useEffect(() => {
    // ✅ don't call API if user is null
    if (!user) {
      console.log("User not logged in yet");
      return;
    }

    apiCall();
  }, [user]);

  return (
    <>
      <h1>Student List</h1>
      <div className="table-container">
        {students.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email ID</th>
                <th>Course Name</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td data-label="Student Name">{student.name}</td>
                  <td data-label="Email Id">{student.emailId}</td>
                  <td data-label="Course Name">{student.courseName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>Loading students...</p>
        )}

        <button className="btn" onClick={apiCall}>
          Reload Students
        </button>
      </div>
    </>
  );
};

export default Students;
