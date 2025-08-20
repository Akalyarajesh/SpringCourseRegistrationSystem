// import { Link } from "react-router-dom";
// import "../Style/Navbar.css";

// const Navbar = () => {
//   return (
//     <nav className="navbar">
//       <div className="nav-logo">CourseHub</div>
//       <ul className="nav-links">
//         <li>
//           <Link to="/">Home</Link>
//         </li>
//         <li>
//           <Link to="/register">Register</Link>
//         </li>
//         <li>
//           <Link to="/students">Enrolled Students</Link>
//         </li>
//         <li>
//           <Link to="/courses">Courses</Link>
//         </li>
//         <li>
//           <Link to="/login">Login</Link>
//         </li>
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;

import { Link } from "react-router-dom";
import "../Style/Navbar.css";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <div className="nav-logo">CourseHub</div>
      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/register">Register</Link>
        </li>
        <li>
          <Link to="/courses">Courses</Link>
        </li>

        {/* Show Admin pages only if role=ADMIN */}
        {user?.role === "ADMIN" && (
          <>
            <li>
              <Link to="/students">Enrolled Students</Link>
            </li>
            <li>
              <Link to="/admin">Add Courses</Link>
            </li>
          </>
        )}

        {/* Login / Logout */}
        {user ? (
          <li>
            <button onClick={logout} className="btn">
              Logout ({user.username})
            </button>
          </li>
        ) : (
          <li>
            <Link to="/login">Login</Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
