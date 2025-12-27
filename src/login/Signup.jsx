import { useParams, useNavigate } from "react-router-dom";
import RoleBadge from "./RoleBadge";

export default function Signup() {
  const { role } = useParams();
  const navigate = useNavigate();

  return (
    <div className="page">
      <RoleBadge role={role} />
      <h2>{role === "admin" ? "Admin Signup" : "User Signup"}</h2>

      <input placeholder="Name" />
      <input placeholder="Email" />
      <input type="password" placeholder="Password" />

      <button onClick={() => navigate(`/login/${role}`)}>
        Sign Up
      </button>
    </div>
  );
}
