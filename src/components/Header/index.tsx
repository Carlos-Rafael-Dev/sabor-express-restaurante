
import sacolaIcon from "../../assets/bolsa-de-compras.png";
import loginIcon from "../../assets/usuario-login.png";
import { useState } from "react";
import PedidoPage from "../../pages/Pedido";
import { usePedido } from "../../hooks/usePedido";
import { NavLink } from "react-router-dom";
import { useUsuario } from "../../hooks/useUsuario";

export default function Header() {
  const [cartOpen, setCartOpen] = useState(false);
  const { usuario } = useUsuario();

  const { pedido } = usePedido();
  const quantidadeItens = pedido?.getItens().length ?? 0;

  return (
    <div className="header">
      <img src="/Logotipo-restaurante-cor.png" alt="Logotipo" />

      <nav className="navbar">
        <a href="#">Cardápio</a>
        <a href="#">Sobre</a>
        <a href="#">Contato</a>
      </nav>

      <NavLink to={usuario ? "/usuario" : "/login"}>
        <button className="user-login">
          <img src={loginIcon} alt="Usuário" />
        </button>
      </NavLink>

      <button
        className="shopping-cart"
        onClick={() => setCartOpen(true)}
      >
        <img src={sacolaIcon} alt="Carrinho" />

        {quantidadeItens > 0 && (
          <span className="cart-badge">{quantidadeItens}</span>
        )}
      </button>

      <PedidoPage
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
      />
    </div>
  );
}
