import { Link } from "react-router-dom";
import "../Style/CourseCard.css";

// course comes from home page
const CourseCard = ({ course }) => {
  return (
    <div className="course-card">
      <img
        src={`http://localhost:8080/courses/${course.courseId}/image`}
        alt=" "
      />
      <h3>{course.courseName}</h3>
      <p>
        <strong>Trainer:</strong> {course.trainer}
      </p>
      <p>
        <strong>Duration:</strong> {course.durationInWeek} Month
      </p>
      <Link to={`/courses/${course.courseId}`} className="details-btn">
        View Details
      </Link>
    </div>
  );
};

export default CourseCard;
