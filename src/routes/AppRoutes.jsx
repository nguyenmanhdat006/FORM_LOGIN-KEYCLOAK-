import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Registration from "../pages/Registration";
import Scene from "../pages/Scene";
import keycloak from "../auth/keycloak";
import Dashboard from "../pages/Dashboard";

const ProtectedRoute = ({ children, roles }) => {
  const userRoles =
    keycloak.tokenParsed?.realm_access?.roles || [];

  if (roles && !roles.some((r) => userRoles.includes(r))) {
    return <div>403 - Forbidden</div>;
  }

  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/registration" element={<Registration />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route
        path="/scene"
        element={
          <ProtectedRoute roles={["USER"]}>
            <Scene />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
