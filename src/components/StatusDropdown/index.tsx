import { useEffect, useRef, useState } from "react";
import { Pedido } from "../../domain/entities/Pedido";
import { useUsuario } from "../../hooks/useUsuario";
import { StatusPedido } from "../../domain/enums/StatusPedido";

type Props = {
  pedido: Pedido;
};

const STATUS_LABELS: Record<StatusPedido, string> = {
  [StatusPedido.ABERTO]: "Pendente",
  [StatusPedido.PREPARANDO]: "Preparando",
  [StatusPedido.EM_ROTA]: "Em rota",
  [StatusPedido.FINALIZADO]: "Concluído",
  [StatusPedido.CANCELADO]: "Cancelado",
};

export function StatusDropdown({ pedido }: Props) {
  const { atualizarStatusPedido } = useUsuario();
  const [aberto, setAberto] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setAberto(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setAberto(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function selecionarStatus(status: StatusPedido) {
    if (status !== pedido.getStatus()) {
      atualizarStatusPedido(pedido.getId(), status);
    }
    setAberto(false);
  }

  const statusAtual = pedido.getStatus() as StatusPedido;

  return (
    <div className="status-dropdown" ref={wrapperRef}>
      <button
        type="button"
        className={`pedido-status-btn status-${statusAtual}`}
        onClick={() => setAberto((prev) => !prev)}
        aria-expanded={aberto}
        aria-haspopup="menu"
        aria-label={`Alterar estado do pedido (atual: ${
          STATUS_LABELS[statusAtual] ?? pedido.getStatusLabel()
        })`}
      >
        <span className="status-dot" aria-hidden="true" />
        <span className="status-label">
          {STATUS_LABELS[statusAtual] ?? pedido.getStatusLabel()}
        </span>
        <svg
          className={`status-caret ${aberto ? "is-open" : ""}`}
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {aberto && (
        <div className="status-menu" role="menu">
          {Object.values(StatusPedido).map((status) => {
            const ativo = statusAtual === status;
            return (
              <button
                type="button"
                key={status}
                role="menuitemradio"
                aria-checked={ativo}
                className={`status-option status-${status} ${
                  ativo ? "is-atual" : ""
                }`}
                onClick={() => selecionarStatus(status)}
              >
                <span className="status-dot" aria-hidden="true" />
                <span>{STATUS_LABELS[status] ?? status}</span>
                {ativo && (
                  <span className="status-check" aria-hidden="true">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}