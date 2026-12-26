import { useEffect, useMemo, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import { useUsuario } from "../../hooks/useUsuario";
import { Pedido } from "../../domain/entities/Pedido";
import { TipoUsuario } from "../../domain/enums/TipoUsuario";
import AdminSidebar from "../../components/AdminSidebar";
import AdminPedidoCard from "../../components/AdminPedidoCard";

type FiltroStatus = "PENDENTE" | "CONCLUIDO" | "CANCELADO";

export default function AdminPedidosPage() {
  const { historicoPedidos, usuario, logout, isLoading } = useUsuario();
  const [filtroStatus, setFiltroStatus] = useState<FiltroStatus>("PENDENTE");
  const [menuAberto, setMenuAberto] = useState(false);
  const avatarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        avatarRef.current &&
        !avatarRef.current.contains(event.target as Node)
      ) {
        setMenuAberto(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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
      <AdminSidebar />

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

            <div className="admin-avatar-wrap" ref={avatarRef}>
              <button
                type="button"
                className="admin-avatar"
                onClick={() => setMenuAberto((prev) => !prev)}
                aria-label="Menu do administrador"
                aria-expanded={menuAberto}
              >
                {iniciais}
              </button>

              {menuAberto && (
                <div className="admin-avatar-menu" role="menu">
                  <span className="admin-avatar-nome">{usuario.getNome()}</span>
                  <button
                    type="button"
                    role="menuitem"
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

        <main className="admin-pedidos-page">
          {/* Filtros em pílula centralizados */}
          <div
            className="admin-filtros"
            role="tablist"
            aria-label="Status dos pedidos"
          >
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