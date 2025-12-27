import { useNavigate } from "react-router-dom";

export default function SelectUser() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>Select User Type</h1>

      <div className="btn-group">
        <button onClick={() => navigate("/login/admin")}>
          Admin
        </button>

        <button onClick={() => navigate("/login/user")}>
          Normal User
        </button>
      </div>
    </div>
  );
}
