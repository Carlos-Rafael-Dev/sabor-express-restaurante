import { NavLink } from "react-router-dom";

const ADMIN_LINKS = [
  { to: "/admin/dashboard", label: "Dashboard" },
  { to: "/admin/pedidos", label: "Pedidos" },
  { to: "/admin/catalogo", label: "Catálogo" },
] as const;

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__brand">
        <img src="/Logotipo-restaurante-cor.png" alt="Sabor Express" />
      </div>

      <nav className="admin-nav" aria-label="Navegação administrativa">
        {ADMIN_LINKS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `admin-nav__link ${isActive ? "is-active" : ""}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}