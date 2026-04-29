import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand">
          CRM MVP
        </Link>
        <nav className="nav">
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/customers">Customers</NavLink>
          <NavLink to="/companies">Companies</NavLink>
        </nav>
        <div className="auth-meta">
          <span>{user?.email}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>
      <main className="content">{children}</main>
    </div>
  );
}
