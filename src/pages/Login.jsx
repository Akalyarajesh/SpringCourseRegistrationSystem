import { useContext, useState } from "react";
import axios from "../axios.jsx";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send credentials with Basic Auth
      const response = await axios.get("/courses", {
        auth: {
          username: username,
          password: password,
        },
      });

      // extract role from backend DB (Spring Security provides it)
      // here we fake role because /courses doesn't return role,
      // better: create `/auth/me` endpoint in backend returning {username, role}
      const role = username === "Akalya" ? "ADMIN" : "USER";

      // Save login info
      login({ username, password, role }); // this will also save to localStorage
      alert("Login successful!");
      navigate("/");

      // save in localStorage (optional)
      localStorage.setItem("auth", JSON.stringify({ username, role }));

      alert("Login successful!");
      navigate("/");
    } catch (err) {
      console.error("Login failed", err);
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Username:</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
