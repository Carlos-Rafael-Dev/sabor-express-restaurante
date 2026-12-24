import { useState } from "react";
import { Pedido } from "../../domain/entities/Pedido";
import { useUsuario } from "../../hooks/useUsuario";
import { StatusPedido } from "../../domain/enums/StatusPedido";

type Props = {
  pedido: Pedido;
};

export function StatusDropdown({ pedido }: Props) {
  const { atualizarStatusPedido } = useUsuario();
  const [aberto, setAberto] = useState(false);

  function selecionarStatus(status: StatusPedido) {
    atualizarStatusPedido(pedido.getId(), status);
    setAberto(false);
  }

  return (
    <div className="status-dropdown">
      {/* STATUS ATUAL (clicável) */}
      <span
        className={`pedido-status status-${pedido.getStatus()}`}
        onClick={() => setAberto(!aberto)}
        style={{ cursor: "pointer" }}
      >
        {pedido.getStatusLabel()} ▼
      </span>

      {/* LISTA DE STATUS */}
      {aberto && (
        <div className="status-menu">
          {Object.values(StatusPedido).map((status) => (
            <div
              key={status}
              className="status-option"
              onClick={() => selecionarStatus(status)}
            >
              {status}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
