import { useState } from "react";
import axios from "../axios.jsx";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Admin = () => {
  const [course, setCourse] = useState({
    courseId: "",
    courseName: "",
    trainer: "",
    durationInWeek: "",
  });
  const [image, setImage] = useState(null);

  const { user } = useContext(AuthContext);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCourse({ ...course, [name]: value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
    // setCourse({...course, image: e.target.files[0]})
  };

  const submitHandler = (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("imageFile", image);
    formData.append(
      "course",
      new Blob([JSON.stringify(course)], { type: "application/json" })
    );

    axios
      .post("/admin/addcourses", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        auth: {
          username: user.username,
          password: user.password,
        },
      })
      .then((response) => {
        console.log("Course added successfully:", response.data);
        alert("Course added successfully");
      })
      .catch((error) => {
        console.error("Error adding course:", error);
        alert("Error adding course");
      });
  };

  return (
    <div className="container">
      <div className="center-container">
        <form className="row g-3 pt-5" onSubmit={submitHandler}>
          <div className="col-md-6">
            <label className="form-label">
              <h6>CourseId</h6>
            </label>
            <input
              type="text"
              name="courseId"
              className="form-control"
              placeholder="Enter your CourseId"
              value={course.courseId}
              onChange={handleInputChange}
              id="courseId"
            />
          </div>
          <div className="col-12">
            <label className="form-label">
              <h6>courseName</h6>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Add CourseName"
              value={course.courseName}
              name="courseName"
              onChange={handleInputChange}
              id="courseName"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">
              <h6>Trainer</h6>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Trainer Name"
              onChange={handleInputChange}
              value={course.trainer}
              name="trainer"
            />
          </div>
          <div className="col-5">
            <label className="form-label">
              <h6>durationInWeek</h6>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Eg:4 Months"
              onChange={handleInputChange}
              value={course.durationInWeek}
              name="durationInWeek"
              id="durationInWeek"
            />
          </div>

          {/* <input className='image-control' type="file" name='file' onChange={(e) => setCourse({...course, image: e.target.files[0]})} />
    <button className="btn btn-primary" >Add Photo</button>  */}
          <div className="col-md-4">
            <label className="form-label">
              <h6>Image</h6>
            </label>
            <input
              className="form-control"
              type="file"
              onChange={handleImageChange}
            />
          </div>

          <div className="col-12">
            <button
              type="submit"
              className="btn btn-primary"
              onClick={submitHandler}
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Admin;
