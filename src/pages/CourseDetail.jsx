import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "../axios";
import "../Style/CourseDetail.css";

const CourseDetail = () => {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    axios
      .get(`/courses/${courseId}`)
      .then((res) => setCourse(res.data))
      .catch((err) => console.error("Error fetching course:", err));
  }, [courseId]);

  if (!course) return <p>Loading...</p>;

  return (
    <div className="course-detail">
      <div className="course-img">
        <img
          src={`http://localhost:8080/courses/${course.courseId}/image`}
          alt=" "
        />
        <div className="bor"></div>
      </div>
      <div className="course-details">
        <h1>{course.courseName}</h1>
        <p>
          <strong>Trainer:</strong> {course.trainer}
        </p>
        <p>
          <strong>Duration:</strong> {course.durationInWeek} Month
        </p>
      </div>
    </div>
  );
};

export default CourseDetail;
