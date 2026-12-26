import { useState } from "react";
import { StatusDropdown } from "../StatusDropdown";
import {
  Pedido,
  type FormaPagamentoPedido,
} from "../../domain/entities/Pedido";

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

const PAGAMENTO_LABELS: Record<FormaPagamentoPedido, string> = {
  PIX: "Pix",
  CARTAO_CREDITO: "Crédito",
  CARTAO_DEBITO: "Débito",
  DINHEIRO: "Dinheiro",
};

function formatarMoeda(valor: number): string {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}

function formatarFormaPagamento(pedido: Pedido): string {
  const forma = pedido.getFormaPagamento();
  if (!forma) return "Não informado";

  const label = PAGAMENTO_LABELS[forma] ?? forma;
  const troco = pedido.getTrocoPara()?.trim();

  if (forma === "DINHEIRO" && troco) {
    return `${label} (troco p/ R$ ${troco})`;
  }

  return label;
}

export default function AdminPedidoCard({ pedido, index }: Props) {
  const [itensAbertos, setItensAbertos] = useState(true);

  const status = pedido.getStatus();
  const config = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG];
  const isLocked = ["FINALIZADO", "CANCELADO"].includes(status);

  const codigoPedido =
    typeof index === "number"
      ? `#${String(index + 1).padStart(2, "0")}`
      : `#${pedido.getId().slice(0, 8).toUpperCase()}`;

  const itens = pedido.getItens();
  const totalUnidades = itens.reduce(
    (acc, item) => acc + item.getQuantidade(),
    0
  );

  const enderecoFormatado = pedido.getEndereco()?.formatar() ?? "Não informado";
  const pagamentoFormatado = formatarFormaPagamento(pedido);
  const totalFormatado = formatarMoeda(pedido.calcularTotal());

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
          <span className="icon" aria-hidden="true">
            👤
          </span>
          <span>{pedido.getNomeUsuario()}</span>
        </div>

        <div className="card-linha">
          <span className="icon" aria-hidden="true">
            📅
          </span>
          <span>{pedido.getDataInicialFormatada()}</span>
        </div>

        <div className="card-linha">
          <span className="icon" aria-hidden="true">
            ⏱
          </span>
          <span>{pedido.getHorarioInicial()}</span>
          <span className="separador-hora">—</span>
          <span>{pedido.getHorarioFinal() ?? "-"}</span>
        </div>

        <div className="card-linha card-linha--wrap" title={enderecoFormatado}>
          <span className="icon" aria-hidden="true">
            📍
          </span>
          <span>{enderecoFormatado}</span>
        </div>

        <div className="card-linha">
          <span className="icon" aria-hidden="true">
            💳
          </span>
          <span>{pagamentoFormatado}</span>
        </div>
      </div>

      {/* ITENS DO PEDIDO */}
      <div className="card-itens-box">
        <button
          type="button"
          className="card-itens-toggle"
          onClick={() => setItensAbertos((prev) => !prev)}
          aria-expanded={itensAbertos}
        >
          <span>Itens ({totalUnidades})</span>
          <span aria-hidden="true">{itensAbertos ? "−" : "+"}</span>
        </button>

        {itensAbertos && (
          <ul className="card-itens-lista">
            {itens.length === 0 ? (
              <li className="card-itens-vazio">Sem itens detalhados</li>
            ) : (
              itens.map((item, i) => {
                const descricao = item.getDescricao();
                const pratoId = item.getPrato?.().getId?.() ?? descricao.nome;

                return (
                  <li key={`${pratoId}-${i}`} className="card-item-row">
                    <div className="card-item-main">
                      <span className="card-item-qtd">
                        {item.getQuantidade()}x
                      </span>
                      <span className="card-item-nome" title={descricao.nome}>
                        {descricao.nome}
                      </span>
                      <span className="card-item-subtotal">
                        {formatarMoeda(item.getTotal())}
                      </span>
                    </div>

                    {descricao.observacao && (
                      <p className="card-item-obs">
                        Obs: {descricao.observacao}
                      </p>
                    )}
                  </li>
                );
              })
            )}
          </ul>
        )}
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