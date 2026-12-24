import { useEffect, useMemo, useRef, useState } from "react";
import Header from "../../components/Header";
import CategoryFilter from "../../components/CategoryFilter";
import { CategoriaPrato } from "../../domain/enums/CategoriaPrato";
import { cardapio } from "../../data/cardapio";
import { TipoUsuario } from "../../domain/enums/TipoUsuario";
import { useUsuario } from "../../hooks/useUsuario";
import { Navigate } from "react-router-dom";
import type { Prato } from "../../domain/entities/Prato";
import { Combo } from "../../domain/entities/Combo";
import { CardAdmin } from "../../components/Card/CardAdmin";
import "../../styles/modal-prato.css";
import { NovoPratoModal } from "../../components/Modal/NovoPratoModal";
import NovoComboModal from "../../components/Modal/NovoComboModal";

export default function AdminCatalogoPage() {
  const { usuario, isLoading } = useUsuario();

  const [modalAberto, setModalAberto] = useState<"PRATO" | "COMBO" | null>(
    null
  );
  const [pratoEmEdicao, setPratoEmEdicao] = useState<Prato | null>(null);
  const [comboEmEdicao, setComboEmEdicao] = useState<Combo | null>(null);

  const [categoriaAtiva, setCategoriaAtiva] = useState<CategoriaPrato>(
    CategoriaPrato.SALADAS
  );

  const [menuAberto, setMenuAberto] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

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

  return (
    <>
      <Header />

      <section className="admin-catalogo-page">
        {/* TOPO */}
        <div className="catalogo-topo">
          <span className="total-itens">Total item - {totalItens}</span>

          <div className="add-item-wrapper" ref={dropdownRef}>
            <button
              className="btn-add-item"
              onClick={() => setMenuAberto((prev) => !prev)}
            >
              + Novo
            </button>

            {menuAberto && (
              <div className="dropdown-add-item">
                <button onClick={() => handleCadastrar("PRATO")}>Prato</button>

                <button onClick={() => handleCadastrar("COMBO")}>Combo</button>
              </div>
            )}
          </div>
        </div>

        {/* FILTRO */}
        <CategoryFilter
          categoriaAtiva={categoriaAtiva}
          onSelecionar={setCategoriaAtiva}
        />

        {/* TITULO */}
        <h2 className="titulo-categoria">{getTituloCategoria()}</h2>

        {/* GRID */}
        <div className="catalogo-grid">
          {itensFiltrados.length === 0 ? (
            <p className="catalogo-vazio">Nenhum item nesta categoria.</p>
          ) : (
            itensFiltrados.map((item) => {
              const preco = item.getPreco();

              return (
                <CardAdmin
                  key={item.getId()}
                  id={item.getId()}
                  imagem={item.getImagem()}
                  nome={item.getNome()}
                  descricao={item.getDescricao()}
                  preco={preco}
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
              );
            })
          )}
        </div>

        {/* MODAL PRATO */}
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

        {/* MODAL COMBO */}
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
      </section>
    </>
  );
}
