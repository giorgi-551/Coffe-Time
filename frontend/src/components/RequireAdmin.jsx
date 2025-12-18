import { Navigate } from "react-router-dom";
import { getRole } from "../auth.js";

export default function RequireAdmin({ children }) {
  if (getRole() !== "ADMIN") {
    return <Navigate to="/sign-in" replace />;
  }
  return children;
}
