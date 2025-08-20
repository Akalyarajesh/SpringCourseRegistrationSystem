// import { Link } from "react-router-dom";

// const Home = () => {
//   return (
//     <>
//       <div>
//         <h1>COURSE REGISTRATION SYSTEM</h1>
//         <Link to="/register">
//           <button>Register a course</button>
//         </Link>
//         <Link to="/courses">
//           <button>Available Course</button>
//         </Link>
//         <Link to="/students">
//           <button>Enrolled Student</button>
//         </Link>
//       </div>
//     </>
//   );
// };

// export default Home;

import { useEffect, useState } from "react";
import axios from "../axios";
import Banner from "../components/Banner";
import CourseCard from "../components/CourseCard";
import { Link } from "react-router-dom";

import "../Style/Home.css";

const Home = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios
      .get("/courses")
      .then((res) => setCourses(res.data))
      .catch((err) => console.error("Error fetching courses:", err));
  }, []);

  return (
    <>
      <Banner />
      <section className="courses-section">
        <h2>Available Courses</h2>
        <div className="course-grid">
          {courses.map((course) => (
            <CourseCard key={course.courseId} course={course} />
          ))}
        </div>
      </section>
    </>
  );
};
export default Home;
