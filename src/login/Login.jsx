import { useParams, useNavigate } from "react-router-dom";
import RoleBadge from "./RoleBadge";

export default function Login() {
  const { role } = useParams();
  const navigate = useNavigate();

  return (
    <div className="page">
      <RoleBadge role={role} />
      <h2>{role === "admin" ? "Admin Login" : "User Login"}</h2>

      <input placeholder="Email" />
      <input type="password" placeholder="Password" />

      <button onClick={() => navigate("/home")}>
        Login
      </button>

      <p>
        Don’t have an account?{" "}
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate(`/signup/${role}`)}
        >
          Sign Up
        </span>
      </p>
    </div>
  );
}
