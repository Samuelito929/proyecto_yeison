import { Navigate } from "react-router-dom";

export default function PrivateRoute({ user, children }) {
  // Si no hay usuario autenticado, redirige a /login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si hay usuario autenticado, muestra el contenido protegido
  return children;
}
