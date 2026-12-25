import { StatusDropdown } from "../StatusDropdown";
import { Pedido } from "../../domain/entities/Pedido";
import "../../styles/admin-pedido-card.css";

type Props = {
  pedido: Pedido;
  index?: number;
};

const STATUS_CONFIG = {
  ABERTO: { label: "Pendente", color: "#ef4444" },
  PREPARANDO: { label: "Pendente", color: "#ef4444" },
  EM_ROTA: { label: "Pendente", color: "#ef4444" },
  FINALIZADO: { label: "Concluído", color: "#15803d" },
  CANCELADO: { label: "Cancelado", color: "#374151" },
} as const;

export default function AdminPedidoCard({ pedido, index }: Props) {
  const status = pedido.getStatus();
  const config = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG];
  const isLocked = ["FINALIZADO", "CANCELADO"].includes(status);

  const codigoPedido =
    typeof index === "number"
      ? `#${String(index + 1).padStart(2, "0")}`
      : `#${pedido.getId().slice(0, 8).toUpperCase()}`;

  const totalFormatado = `R$ ${pedido.calcularTotal().toFixed(2).replace(".", ",")}`;

  return (
    <article className="admin-pedido-card">
      {/* HEADER */}
      <div className="card-header">
        <strong className="pedido-numero" title={pedido.getId()}>
          {codigoPedido}
        </strong>

        {isLocked ? (
          <span
            className={`pedido-status status-${status}`}
            style={{ color: config?.color }}
          >
            {config?.label ?? pedido.getStatusLabel()}
          </span>
        ) : (
          <div className="status-dropdown-wrapper">
            <StatusDropdown pedido={pedido} />
          </div>
        )}
      </div>

      {/* DADOS */}
      <div className="card-linhas">
        <div className="card-linha">
          <span className="icon" aria-hidden="true">👤</span>
          <span>{pedido.getNomeUsuario()}</span>
        </div>

        <div className="card-linha">
          <span className="icon" aria-hidden="true">📅</span>
          <span>{pedido.getDataInicialFormatada()}</span>
        </div>

        <div className="card-linha">
          <span className="icon" aria-hidden="true">⏱</span>
          <span>{pedido.getHorarioInicial()}</span>
          <span className="separador-hora">—</span>
          <span>{pedido.getHorarioFinal() ?? "-"}</span>
        </div>
      </div>

      {/* DIVISOR TRACEJADO */}
      <div className="card-divider" />

      {/* TOTAL */}
      <div className="card-footer">
        <strong>{totalFormatado}</strong>
      </div>
    </article>
  );
}