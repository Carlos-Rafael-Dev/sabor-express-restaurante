import { useState } from "react";
import { Navigate, NavLink } from "react-router-dom";
import { useUsuario } from "../../hooks/useUsuario";
import { usePedido } from "../../hooks/usePedido";
import type { FormaPagamentoPedido } from "../../domain/entities/Pedido";
import Button from "../../components/Button";
import "../../styles/checkout.css";

const FORMAS_PAGAMENTO: {
  id: FormaPagamentoPedido;
  label: string;
  detalhe: string;
}[] = [
  { id: "PIX", label: "Pix", detalhe: "Aprovação imediata" },
  { id: "CARTAO_CREDITO", label: "Crédito", detalhe: "Na entrega" },
  { id: "CARTAO_DEBITO", label: "Débito", detalhe: "Na entrega" },
  { id: "DINHEIRO", label: "Dinheiro", detalhe: "Troco sob solicitação" },
];

export default function Checkout() {
  const { usuario } = useUsuario();
  const { pedido, finalizarPedido } = usePedido();
  const [formaPagamento, setFormaPagamento] =
    useState<FormaPagamentoPedido>("PIX");
  const [trocoPara, setTrocoPara] = useState("");

  if (!usuario || !pedido) return null;

  const enderecoUsuario = usuario.getEndereco();
  const total = pedido.calcularTotal();
  const pedidoVazio = total === 0;

  if (!enderecoUsuario) {
    return <Navigate to="/endereco" replace state={{ modo: "cadastro" }} />;
  }

  if (pedidoVazio) {
    return <Navigate to="/" replace />;
  }

  function handleFinalizar() {
    if (pedidoVazio || !pedido || !enderecoUsuario) return;

    pedido.definirEndereco(enderecoUsuario);
    pedido.definirFormaPagamento(
      formaPagamento,
      formaPagamento === "DINHEIRO" ? trocoPara.trim() || undefined : undefined
    );

    finalizarPedido();
  }

  const formatarMoeda = (valor: number) =>
    `R$ ${valor.toFixed(2).replace(".", ",")}`;

  const labelPagamentoAtual =
    FORMAS_PAGAMENTO.find((f) => f.id === formaPagamento)?.label ??
    formaPagamento;

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <header className="checkout-header">
          <div>
            <span className="checkout-eyebrow">Finalização</span>
            <h1 className="checkout-title">Confirmar pedido</h1>
          </div>

          <NavLink to="/" className="checkout-link-voltar">
            ← Voltar ao catálogo
          </NavLink>
        </header>

        <div className="checkout-grid">
          <div className="checkout-coluna-principal">
            {/* ITENS */}
            <section className="checkout-card" aria-label="Itens do pedido">
              <div className="checkout-card__topo">
                <h2>Itens do pedido</h2>
                <span className="checkout-badge">
                  {pedido.getItens().length}{" "}
                  {pedido.getItens().length === 1 ? "item" : "itens"}
                </span>
              </div>

              <div className="checkout-itens">
                {pedido.getItens().map((item, index) => {
                  const descricao = item.getDescricao();

                  return (
                    <div key={index} className="checkout-item">
                      <div className="checkout-item__info">
                        <strong>{descricao.nome}</strong>
                        {descricao.observacao && (
                          <p className="checkout-item__obs">
                            {descricao.observacao}
                          </p>
                        )}
                        <span className="checkout-item__qtd">
                          Quantidade: {item.getQuantidade()}
                        </span>
                      </div>

                      <strong className="checkout-item__subtotal">
                        {formatarMoeda(item.getTotal())}
                      </strong>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* ENDEREÇO */}
            <section className="checkout-card" aria-label="Endereço de entrega">
              <div className="checkout-card__topo">
                <h2>Endereço de entrega</h2>
                <NavLink to="/endereco" className="checkout-link-acao">
                  Alterar endereço
                </NavLink>
              </div>

              <p className="checkout-endereco">{enderecoUsuario.formatar()}</p>
            </section>

            {/* FORMA DE PAGAMENTO */}
            <section className="checkout-card" aria-label="Forma de pagamento">
              <div className="checkout-card__topo">
                <h2>Forma de pagamento</h2>
              </div>

              <div className="checkout-pagamento-grid" role="radiogroup">
                {FORMAS_PAGAMENTO.map((opcao) => {
                  const selecionada = formaPagamento === opcao.id;

                  return (
                    <button
                      key={opcao.id}
                      type="button"
                      role="radio"
                      aria-checked={selecionada}
                      className={`checkout-pagamento-opcao ${
                        selecionada ? "is-selected" : ""
                      }`}
                      onClick={() => setFormaPagamento(opcao.id)}
                    >
                      <span className="checkout-pagamento-label">
                        {opcao.label}
                      </span>
                      <span className="checkout-pagamento-detalhe">
                        {opcao.detalhe}
                      </span>
                    </button>
                  );
                })}
              </div>

              {formaPagamento === "DINHEIRO" && (
                <div className="checkout-troco">
                  <label htmlFor="troco-para">
                    Troco para quanto? (opcional)
                  </label>
                  <input
                    id="troco-para"
                    type="text"
                    inputMode="decimal"
                    placeholder="Ex.: 100,00"
                    value={trocoPara}
                    onChange={(e) => setTrocoPara(e.target.value)}
                  />
                </div>
              )}
            </section>
          </div>

          {/* RESUMO E AÇÃO */}
          <aside className="checkout-resumo" aria-label="Resumo do pedido">
            <div className="checkout-card checkout-card--destaque">
              <h2>Resumo</h2>

              <div className="checkout-resumo__linha">
                <span>Forma de pagamento</span>
                <strong>{labelPagamentoAtual}</strong>
              </div>

              {formaPagamento === "DINHEIRO" && trocoPara.trim() && (
                <div className="checkout-resumo__linha">
                  <span>Troco para</span>
                  <strong>R$ {trocoPara.trim()}</strong>
                </div>
              )}

              <div className="checkout-divider" />

              <div className="checkout-resumo__total">
                <span>Total</span>
                <strong>{formatarMoeda(total)}</strong>
              </div>

              <Button
                onClick={handleFinalizar}
                disabled={pedidoVazio}
                className="checkout-btn-enviar"
              >
                Enviar Pedido
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}