import { Navigate, NavLink } from "react-router-dom";
import { useUsuario } from "../../hooks/useUsuario";
import { usePedido } from "../../hooks/usePedido";
import Button from "../../components/Button";

export default function Checkout() {
  const { usuario } = useUsuario();
  const { pedido, finalizarPedido } = usePedido();

  if (!usuario || !pedido) return null;

  const pedidoVazio = pedido.calcularTotal() === 0;

  if (!usuario?.getEndereco()) {
    return <Navigate to="/endereco" replace state={{ modo: "cadastro" }} />;
  }

  if (pedidoVazio) {
    return <Navigate to="/" replace />;
  }

  function handleFinalizar() {
    if (pedidoVazio) return;

    finalizarPedido();
  }

  return (
    <>
      <section>
        <h2>Confirmar pedido</h2>

        {pedido.getItens().map((item, index) => {
          const descricao = item.getDescricao();

          return (
            <div key={index}>
              <strong>{descricao.nome}</strong>
              {descricao.observacao && <p>{descricao.observacao}</p>}
              <p>Quantidade: {item.getQuantidade()}</p>
              <p>Subtotal: R$ {item.getTotal().toFixed(2)}</p>
            </div>
          );
        })}

        <p>Total: R$ {pedido.calcularTotal().toFixed(2)}</p>
      </section>

      <div>
        <h3>Endereço de entrega</h3>
        <p>{usuario.getEndereco()?.formatar()}</p>
      </div>

      <div>
        <NavLink to="/">Voltar ao catálogo</NavLink>

        <NavLink to="/endereco">Alterar endereço</NavLink>
      </div>

      <Button onClick={handleFinalizar} disabled={pedidoVazio}>
        Enviar Pedido
      </Button>

      {pedidoVazio && (
        <p>Seu carrinho está vazio. Adiocione itens para continuar.</p>
      )}
    </>
  );
}
