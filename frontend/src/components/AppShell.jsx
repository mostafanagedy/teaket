import { LayoutDashboard, LogOut, ShieldCheck, Ticket } from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/useAuth.js';

export default function AppShell() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">IT</span>
          <div>
            <strong>Helpdesk</strong>
            <small>Service desk</small>
          </div>
        </div>

        <nav className="nav-list" aria-label="Primary navigation">
          <NavLink to="/dashboard">
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
          <NavLink to="/tickets">
            <Ticket size={18} />
            Tickets
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin">
              <ShieldCheck size={18} />
              Admin
            </NavLink>
          )}
        </nav>

        <div className="profile-panel">
          <div>
            <strong>{user.username}</strong>
            <small>{user.role}</small>
          </div>
          <button className="icon-button" type="button" onClick={handleLogout} aria-label="Log out">
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
