import "../Style/Banner.css";
import banner from "../assets/img01.jpg";

const Banner = () => {
  return (
    <div className="banner">
      <img src={banner} alt="Course Banner" />
      <div className="banner-text">
        <h1>
          Education & Training <br /> Organization
        </h1>
        <p>
          We offer the most complete course package in the cuntry, for the{" "}
          <br />
          design design and development of Education.
        </p>
      </div>
    </div>
  );
};

export default Banner;
