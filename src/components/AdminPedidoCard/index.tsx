import { StatusDropdown } from "../StatusDropdown";
import { Pedido } from "../../domain/entities/Pedido";

type Props = {
  pedido: Pedido;
  index?: number;
};

const STATUS_CONFIG = {
  ABERTO: { label: "Pendente", color: "#ff4d4f" },
  PREPARANDO: { label: "Pendente", color: "#ff4d4f" },
  EM_ROTA: { label: "Pendente", color: "#ff4d4f" },
  FINALIZADO: { label: "Concluído", color: "#00b894" },
  CANCELADO: { label: "Cancelado", color: "#2d3436" },
};

export default function AdminPedidoCard({ pedido, index }: Props) {
  const status = pedido.getStatus();
  const config = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG];

  const isLocked = ["FINALIZADO", "CANCELADO"].includes(status);

  return (
    <div className="admin-pedido-card">
      {/* HEADER */}
      <div className="card-header">
        <strong className="pedido-numero">
          #{pedido.getId().slice(0,8).toUpperCase()}
        </strong>

        {isLocked ? (
          <span
            className="pedido-status"
            style={{ color: config?.color }}
          >
            {config?.label}
          </span>
        ) : (
          <div className="status-dropdown-wrapper">
            <StatusDropdown pedido={pedido} />
          </div>
        )}
      </div>

      {/* CLIENTE */}
      <div className="card-linha">
        <span className="icon">👤</span>
        <span>{pedido.getNomeUsuario()}</span>
      </div>

      {/* DATA */}
      <div className="card-linha">
        <span className="icon">📅</span>
        <span>{pedido.getDataInicialFormatada()}</span>
      </div>

      {/* HORÁRIOS */}
      <div className="card-linha">
        <span className="icon">⏱</span>
        <span>{pedido.getHorarioInicial()}</span>
        <span className="separador-hora">—</span>
        <span>{pedido.getHorarioFinal() ?? "-"}</span>
      </div>

      {/* DIVISOR TRACEJADO */}
      <div className="card-divider" />

      {/* TOTAL */}
      <div className="card-footer">
        <strong>R$ {pedido.calcularTotal().toFixed(2)}</strong>
      </div>
    </div>
  );
}