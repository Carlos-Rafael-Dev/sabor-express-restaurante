import sacolaIcon from "../../assets/bolsa-de-compras.png";
import loginIcon from "../../assets/usuario-login.png";
import loginAtivoIcon from "../../assets/usuario-login-ativo.png";
import { useState } from "react";
import PedidoPage from "../../pages/Pedido";
import { usePedido } from "../../hooks/usePedido";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useUsuario } from "../../hooks/useUsuario";
import "../../styles/header.css";

export default function Header() {
  const [cartOpen, setCartOpen] = useState(false);
  const { usuario } = useUsuario();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const { pedido } = usePedido();
  const quantidadeItens = pedido?.getItens().length ?? 0;

  function irParaSecao(id: string) {
    if (pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
      return;
    }

    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header className="header">
      <NavLink to="/" className="header-logo" aria-label="Ir para o início">
        <img src="/Logotipo-restaurante-cor.png" alt="Logotipo" />
      </NavLink>

      <nav className="navbar">
        <a
          href="/#cardapio"
          onClick={(e) => {
            e.preventDefault();
            irParaSecao("cardapio");
          }}
        >
          Cardápio
        </a>
        <a
          href="/#sobre"
          onClick={(e) => {
            e.preventDefault();
            irParaSecao("sobre");
          }}
        >
          Sobre
        </a>
        <a
          href="/#contato"
          onClick={(e) => {
            e.preventDefault();
            irParaSecao("contato");
          }}
        >
          Contato
        </a>
      </nav>

      <div className="header-acoes">
      <NavLink
          to={usuario ? "/usuario" : "/login"}
          className={`user-login ${usuario ? "is-logged-in" : ""}`}
          aria-label={usuario ? `Perfil de ${usuario.getNome()}` : "Entrar"}
          title={usuario ? usuario.getNome() : "Entrar"}
        >
          {usuario && (
            <span className="user-name">{usuario.getNome()}</span>
          )}
          <img
            src={usuario ? loginAtivoIcon : loginIcon}
            alt={usuario ? `Usuário ${usuario.getNome()}` : "Usuário"}
          />
        </NavLink>

        <button
          type="button"
          className="shopping-cart"
          onClick={() => setCartOpen(true)}
          aria-label="Abrir carrinho"
        >
          <img src={sacolaIcon} alt="Carrinho" />

          {quantidadeItens > 0 && (
            <span className="cart-badge">{quantidadeItens}</span>
          )}
        </button>
      </div>

      <PedidoPage
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
      />
    </header>
  );
}