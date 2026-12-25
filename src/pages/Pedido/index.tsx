import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import { usePedido } from "../../hooks/usePedido";
import CartItem from "../../components/CartItem";
import "../../styles/cart.css"

type Props = {
  isOpen?: boolean;
  onClose?: () => void;
};

function formatarMoeda(valor: number) {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}

export default function PedidoPage({ isOpen, onClose }: Props) {
  const {
    pedido,
    total,
    aumentarQuantidade,
    diminuirQuantidade,
    removerPrato,
  } = usePedido();

  const navigate = useNavigate();

  const itens = pedido?.getItens() ?? [];
  const frete = itens.length > 0 ? 7 : 0;
  const totalGeral = total + frete;

  function handleFinalizar() {
    if (itens.length === 0) return;
    onClose?.();
    navigate("/checkout");
  }

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? "open" : ""}`}
        onClick={onClose}
      />

      <aside
        className={`cart-panel ${isOpen ? "open" : ""}`}
        aria-label="Carrinho de compras"
      >
        <header className="cart-header">
          <h2>Carrinho ({itens.length})</h2>
          <button
            type="button"
            className="cart-close"
            onClick={onClose}
            aria-label="Fechar carrinho"
          >
            ✕
          </button>
        </header>

        <div className="cart-body">
          {itens.length > 0 ? (
            <>
              <div className="cart-items">
                {itens.map((item, index) => (
                  <CartItem
                    key={`${item.getPrato().getId()}-${index}`}
                    item={item}
                    index={index}
                    onAdd={aumentarQuantidade}
                    onRemove={diminuirQuantidade}
                    onDelete={removerPrato}
                  />
                ))}
              </div>
              
            </>
          ) : (
            <p className="cart-vazio">Seu pedido ainda está vazio.</p>
          )}
        </div>

        {itens.length > 0 && (
          <footer className="resumo">
            <h3>Resumo</h3>

            <div className="resumo-linha">
              <span>Subtotal</span>
              <span>{formatarMoeda(total)}</span>
            </div>

            <div className="resumo-linha">
              <span>Frete</span>
              <span>{formatarMoeda(frete)}</span>
            </div>

            <hr className="resumo-divider" />

            <div className="resumo-total">
              <strong>Total</strong>
              <strong>{formatarMoeda(totalGeral)}</strong>
            </div>

            <Button type="button" className="resumo-cta" onClick={handleFinalizar}>
              Finalizar pedido
            </Button>
          </footer>
        )}
      </aside>
    </>
  );
}