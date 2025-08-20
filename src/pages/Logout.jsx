import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Logout = () => {
  const { logout } = useContext(AuthContext);

  return (
    <button onClick={logout} className="btn">
      Logout
    </button>
  );
};

export default Logout;
