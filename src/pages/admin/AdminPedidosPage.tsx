import Header from "../../components/Header";
import Card from "../../components/Card";
import { useUsuario } from "../../hooks/useUsuario";
import { Pedido } from "../../domain/entities/Pedido";
import { TipoUsuario } from "../../domain/enums/TipoUsuario";
import { Navigate } from "react-router-dom";
import { useState } from "react";
import AdminPedidoCard from "../../components/AdminPedidoCard";

type FiltroStatus = "PENDENTE" | "CONCLUIDO" | "CANCELADO";

export default function AdminPedidosPage() {
  const { historicoPedidos, usuario, isLoading } = useUsuario();
  const [filtroStatus, setFiltroStatus] = useState<FiltroStatus>("PENDENTE");

  if (isLoading) return null;

  if (!usuario || usuario.getTipo() !== TipoUsuario.ADMIN) {
    return <Navigate to="/" replace />;
  }

  // Converte DTO -> Entity e ordena por data (mais recente primeiro)
  const pedidosOrdenados = [...historicoPedidos]
    .map(Pedido.fromJSON)
    .sort(
      (a, b) => b.getDataInicial().getTime() - a.getDataInicial().getTime()
    );

  // Função de filtro por status
  const filtrarPorStatus = (pedido: Pedido) => {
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
  };

  const pedidosFiltrados = pedidosOrdenados.filter(filtrarPorStatus);

  // contador de pedidos por status
  const contadores = pedidosOrdenados.reduce(
    (acc, pedido) => {
      const status = pedido.getStatus();

      if (["ABERTO", "PREPARANDO", "EM_ROTA"].includes(status)) {
        acc.pendente++;
      } else if (status === "FINALIZADO") {
        acc.concluido++;
      } else if (status === "CANCELADO") {
        acc.cancelado++;
      }

      return acc;
    },
    { pendente: 0, concluido: 0, cancelado: 0 }
  );

  return (
    <>
      <Header />
      <section className="admin-page">
        <h2>Painel de Pedidos 📦</h2>
        <p>Acompanhe todos os pedidos do sistema</p>

        {/* PEDIDOS EM ANDAMENTO */}
        <Card>
          <div className="filtro-status">
            <h3>Filtrar por status</h3>
            <div className="filtro-botoes">
              <button
                className={filtroStatus === "PENDENTE" ? "ativo" : ""}
                onClick={() => setFiltroStatus("PENDENTE")}
              >
                Pendente ({contadores.pendente})
              </button>

              <button
                className={filtroStatus === "CONCLUIDO" ? "ativo" : ""}
                onClick={() => setFiltroStatus("CONCLUIDO")}
              >
                Concluído ({contadores.concluido})
              </button>

              <button
                className={filtroStatus === "CANCELADO" ? "ativo" : ""}
                onClick={() => setFiltroStatus("CANCELADO")}
              >
                Cancelado ({contadores.cancelado})
              </button>
            </div>
          </div>
        </Card>

        {/* LISTA ÚNICA DE PEDIDOS */}
        <div className="lista-cards-pedidos">
          {pedidosFiltrados.map((pedido, index) => (
            <AdminPedidoCard
              key={pedido.getId()}
              pedido={pedido}
              index={index}
            />
          ))}
        </div>
      </section>
    </>
  );
}
