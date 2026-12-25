import { useMemo, useState } from "react";
import { Navigate, NavLink } from "react-router-dom";
import { useUsuario } from "../../hooks/useUsuario";
import { Pedido } from "../../domain/entities/Pedido";
import { TipoUsuario } from "../../domain/enums/TipoUsuario";
import AdminPedidoCard from "../../components/AdminPedidoCard";

type FiltroStatus = "PENDENTE" | "CONCLUIDO" | "CANCELADO";

export default function AdminPedidosPage() {
  const { historicoPedidos, usuario, logout, isLoading } = useUsuario();
  const [filtroStatus, setFiltroStatus] = useState<FiltroStatus>("PENDENTE");
  const [menuAberto, setMenuAberto] = useState(false);

  const pedidosOrdenados = useMemo(
    () =>
      [...historicoPedidos]
        .map(Pedido.fromJSON)
        .sort(
          (a, b) => b.getDataInicial().getTime() - a.getDataInicial().getTime()
        ),
    [historicoPedidos]
  );

  const contadores = useMemo(
    () =>
      pedidosOrdenados.reduce(
        (acc, pedido) => {
          const status = pedido.getStatus();

          if (["ABERTO", "PREPARANDO", "EM_ROTA"].includes(status)) {
            acc.pendente += 1;
          } else if (status === "FINALIZADO") {
            acc.concluido += 1;
          } else if (status === "CANCELADO") {
            acc.cancelado += 1;
          }

          return acc;
        },
        { pendente: 0, concluido: 0, cancelado: 0 }
      ),
    [pedidosOrdenados]
  );

  const pedidosFiltrados = useMemo(
    () =>
      pedidosOrdenados.filter((pedido) => {
        const status = pedido.getStatus();

        if (filtroStatus === "PENDENTE") {
          return ["ABERTO", "PREPARANDO", "EM_ROTA"].includes(status);
        }
        if (filtroStatus === "CONCLUIDO") {
          return status === "FINALIZADO";
        }
        if (filtroStatus === "CANCELADO") {
          return status === "CANCELADO";
        }
        return true;
      }),
    [pedidosOrdenados, filtroStatus]
  );

  if (isLoading) return null;

  if (!usuario || usuario.getTipo() !== TipoUsuario.ADMIN) {
    return <Navigate to="/" replace />;
  }

  const iniciais =
    usuario
      .getNome()
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "AD";

  return (
    <div className="admin-shell">
      {/* Sidebar verde */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <img src="/Logotipo-restaurante-cor.png" alt="Sabor Express" />
        </div>

        <nav className="admin-nav" aria-label="Navegação administrativa">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `admin-nav__link ${isActive ? "is-active" : ""}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/pedidos"
            className={({ isActive }) =>
              `admin-nav__link ${isActive ? "is-active" : ""}`
            }
          >
            Pedidos
          </NavLink>

          <NavLink
            to="/admin/catalogo"
            className={({ isActive }) =>
              `admin-nav__link ${isActive ? "is-active" : ""}`
            }
          >
            Catálogo
          </NavLink>
        </nav>
      </aside>

      {/* Área principal */}
      <div className="admin-main">
        <header className="admin-topbar">
          <h1 className="admin-topbar__titulo">PEDIDOS</h1>

          <div className="admin-topbar__acoes">
            <button
              type="button"
              className="admin-icon-btn"
              aria-label="Notificações de pedidos"
              title={`Pendentes: ${contadores.pendente}`}
            >
              🔔
              {contadores.pendente > 0 && (
                <span className="admin-badge-dot">{contadores.pendente}</span>
              )}
            </button>

            <div className="admin-avatar-wrap">
              <button
                type="button"
                className="admin-avatar"
                onClick={() => setMenuAberto((prev) => !prev)}
                aria-label="Menu do administrador"
              >
                {iniciais}
              </button>

              {menuAberto && (
                <div className="admin-avatar-menu">
                  <span className="admin-avatar-nome">{usuario.getNome()}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuAberto(false);
                      logout();
                    }}
                  >
                    Sair
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="admin-content">
          {/* Filtros em pílula centralizados */}
          <div className="admin-filtros" role="tablist" aria-label="Status dos pedidos">
            <button
              type="button"
              role="tab"
              aria-selected={filtroStatus === "PENDENTE"}
              className={`admin-filtro-pill ${
                filtroStatus === "PENDENTE" ? "is-active" : ""
              }`}
              onClick={() => setFiltroStatus("PENDENTE")}
            >
              Pendente
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={filtroStatus === "CONCLUIDO"}
              className={`admin-filtro-pill ${
                filtroStatus === "CONCLUIDO" ? "is-active" : ""
              }`}
              onClick={() => setFiltroStatus("CONCLUIDO")}
            >
              Concluído
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={filtroStatus === "CANCELADO"}
              className={`admin-filtro-pill ${
                filtroStatus === "CANCELADO" ? "is-active" : ""
              }`}
              onClick={() => setFiltroStatus("CANCELADO")}
            >
              Cancelado
            </button>
          </div>

          {/* Grid de cards de pedidos */}
          {pedidosFiltrados.length === 0 ? (
            <p className="admin-vazio">
              Nenhum pedido encontrado para este filtro.
            </p>
          ) : (
            <div className="lista-cards-pedidos">
              {pedidosFiltrados.map((pedido, index) => (
                <AdminPedidoCard
                  key={pedido.getId()}
                  pedido={pedido}
                  index={index}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}