import { Routes, Route } from "react-router-dom";

import SelectUser from "./login/SelectUser";
import Login from "./login/Login";
import Signup from "./login/Signup";
import Home from "./Home";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SelectUser />} />
      <Route path="/login/:role" element={<Login />} />
      <Route path="/signup/:role" element={<Signup />} />
      <Route path="/home" element={<Home />} />
    </Routes>
  );
}
