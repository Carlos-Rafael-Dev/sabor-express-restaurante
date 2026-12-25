import { useEffect, useMemo, useRef, useState } from "react";
import { Navigate, NavLink } from "react-router-dom";
import CategoryFilter from "../../components/CategoryFilter";
import { CategoriaPrato } from "../../domain/enums/CategoriaPrato";
import { cardapio } from "../../data/cardapio";
import { TipoUsuario } from "../../domain/enums/TipoUsuario";
import { useUsuario } from "../../hooks/useUsuario";
import type { Prato } from "../../domain/entities/Prato";
import { Combo } from "../../domain/entities/Combo";
import { CardAdmin } from "../../components/Card/CardAdmin";
import { NovoPratoModal } from "../../components/Modal/NovoPratoModal";
import NovoComboModal from "../../components/Modal/NovoComboModal";
import logoSaborExpress from "../../../public/Logotipo-restaurante-cor.png";

export default function AdminCatalogoPage() {
  const { usuario, logout, isLoading } = useUsuario();

  const [modalAberto, setModalAberto] = useState<"PRATO" | "COMBO" | null>(
    null
  );
  const [pratoEmEdicao, setPratoEmEdicao] = useState<Prato | null>(null);
  const [comboEmEdicao, setComboEmEdicao] = useState<Combo | null>(null);

  const [categoriaAtiva, setCategoriaAtiva] = useState<CategoriaPrato>(
    CategoriaPrato.SALADAS
  );

  const [menuAberto, setMenuAberto] = useState(false);
  const [perfilAberto, setPerfilAberto] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMenuAberto(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (isLoading) return null;

  if (!usuario || usuario.getTipo() !== TipoUsuario.ADMIN) {
    return <Navigate to="/" replace />;
  }

  const totalItens = cardapio.length;

  const itensFiltrados = useMemo<(Prato | Combo)[]>(() => {
    return cardapio.filter((item) => item.getCategoria() === categoriaAtiva);
  }, [categoriaAtiva]);

  const handleCadastrar = (tipo: "PRATO" | "COMBO") => {
    setMenuAberto(false);
    setPratoEmEdicao(null);
    setComboEmEdicao(null);
    setModalAberto(tipo);
  };

  const getTituloCategoria = () => {
    switch (categoriaAtiva) {
      case CategoriaPrato.SALADAS:
        return "Saladas";
      case CategoriaPrato.MASSAS:
        return "Massas";
      case CategoriaPrato.BEBIDAS:
        return "Bebidas";
      case CategoriaPrato.SOBREMESAS:
        return "Sobremesas";
      case CategoriaPrato.COMBOS:
        return "Combos";
      default:
        return "Catálogo";
    }
  };

  const iniciais =
    usuario
      .getNome()
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "AD";

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <img src={logoSaborExpress} alt="Sabor Express" />
        </div>

        <nav className="admin-nav" aria-label="Navegação administrativa">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `admin-nav__link ${isActive ? "is-active" : ""}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/pedidos"
            className={({ isActive }) =>
              `admin-nav__link ${isActive ? "is-active" : ""}`
            }
          >
            Pedidos
          </NavLink>

          <NavLink
            to="/admin/catalogo"
            className={({ isActive }) =>
              `admin-nav__link ${isActive ? "is-active" : ""}`
            }
          >
            Catálogo
          </NavLink>
        </nav>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <h1 className="admin-topbar__titulo">MENU ITENS</h1>

          <div className="admin-topbar__acoes">
            <button
              type="button"
              className="admin-icon-btn"
              aria-label="Notificações"
            >
              🔔
            </button>

            <div className="admin-avatar-wrap">
              <button
                type="button"
                className="admin-avatar"
                onClick={() => setPerfilAberto((prev) => !prev)}
                aria-label="Menu do administrador"
              >
                {iniciais}
              </button>

              {perfilAberto && (
                <div className="admin-avatar-menu">
                  <span className="admin-avatar-nome">{usuario.getNome()}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setPerfilAberto(false);
                      logout();
                    }}
                  >
                    Sair
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="admin-catalogo-page">
          <div className="catalogo-topo">
            <span className="total-itens">Total item - {totalItens}</span>

            <div className="add-item-wrapper" ref={dropdownRef}>
              <button
                type="button"
                className="btn-add-item"
                onClick={() => setMenuAberto((prev) => !prev)}
              >
                + Novo
              </button>

              {menuAberto && (
                <div className="dropdown-add-item" role="menu">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleCadastrar("PRATO")}
                  >
                    Prato
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleCadastrar("COMBO")}
                  >
                    Combo
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="catalogo-filtros">
            <CategoryFilter
              categoriaAtiva={categoriaAtiva}
              onSelecionar={setCategoriaAtiva}
            />
          </div>

          <h2 className="titulo-categoria">{getTituloCategoria()}</h2>

          <div className="catalogo-grid">
            {itensFiltrados.length === 0 ? (
              <p className="catalogo-vazio">Nenhum item nesta categoria.</p>
            ) : (
              itensFiltrados.map((item) => (
                <CardAdmin
                  key={item.getId()}
                  id={item.getId()}
                  imagem={item.getImagem()}
                  nome={item.getNome()}
                  descricao={item.getDescricao()}
                  preco={item.getPreco()}
                  categoria={item.getCategoria()}
                  onEditar={() => {
                    if (item instanceof Combo) {
                      setComboEmEdicao(item);
                      setPratoEmEdicao(null);
                      setModalAberto("COMBO");
                    } else {
                      setPratoEmEdicao(item as Prato);
                      setComboEmEdicao(null);
                      setModalAberto("PRATO");
                    }
                  }}
                />
              ))
            )}
          </div>

          <NovoPratoModal
            aberto={modalAberto === "PRATO"}
            pratoParaEditar={pratoEmEdicao}
            onClose={() => {
              setModalAberto(null);
              setPratoEmEdicao(null);
            }}
            onSalvar={(dados) => {
              if (pratoEmEdicao) {
                console.log("Editando prato:", dados);
              } else {
                console.log("Novo prato:", dados);
              }
            }}
          />

          <NovoComboModal
            aberto={modalAberto === "COMBO"}
            comboParaEditar={comboEmEdicao}
            onClose={() => {
              setModalAberto(null);
              setComboEmEdicao(null);
            }}
            onSalvar={(dados) => {
              if (comboEmEdicao) {
                console.log("Editando combo:", dados);
              } else {
                console.log("Novo combo:", dados);
              }
            }}
          />
        </main>
      </div>
    </div>
  );
}