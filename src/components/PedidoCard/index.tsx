import { Pedido } from "../../domain/entities/Pedido";

type PedidoCardProps = {
  pedido: Pedido;
  variante: "ativo" | "historico";
};

export function PedidoCard({ pedido, variante }: PedidoCardProps) {
  const resumo = pedido.getResumoPedido();
  const isAtivo = variante === "ativo";

  return (
    <article
      className={`pedido-card ${isAtivo ? "pedido-card--ativo" : "pedido-card--historico"}`}
    >
      <header className="pedido-card__topo">
        <div className="pedido-card__identidade">
          <span className="pedido-card__id">
            Pedido #{pedido.getId().slice(0, 8)}
          </span>
          <span className="pedido-card__data">
            {pedido.getDataInicialFormatada()}
          </span>
        </div>

        <span className={`pedido-status status-${pedido.getStatus()}`}>
          {pedido.getStatusLabel()}
        </span>
      </header>

      <ul className="pedido-card__itens">
        {resumo.map((item, i) => (
          <li key={i} className="pedido-card__item">
            <span className="pedido-card__item-nome">{item.nome}</span>
            {item.observacao && (
              <span className="pedido-card__item-obs">{item.observacao}</span>
            )}
          </li>
        ))}
      </ul>

      <footer className="pedido-card__rodape">
        <div className="pedido-card__horarios">
          <span>Início: {pedido.getHorarioInicial()}</span>
          {!isAtivo && pedido.getHorarioFinal() && (
            <span>Fim: {pedido.getHorarioFinal()}</span>
          )}
        </div>

        <strong className="pedido-card__total">
          R$ {pedido.calcularTotal().toFixed(2).replace(".", ",")}
        </strong>
      </footer>
    </article>
  );
}