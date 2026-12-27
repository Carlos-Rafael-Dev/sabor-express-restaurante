import { useState, useRef, useEffect, useMemo } from "react";
import { Prato } from "../../domain/entities/Prato";
import { cardapio } from "../../data/cardapio";
import type { Combo } from "../../domain/entities/Combo";
import { CategoriaPrato } from "../../domain/enums/CategoriaPrato";
import "../../styles/novo-prato-modal.css";
import "../../styles/novo-combo-modal.css";

type Props = {
  aberto: boolean;
  onClose: () => void;
  onSalvar: (dados: NovoComboForm) => void;
  comboParaEditar?: Combo | null;
};

type PratoComboForm = {
  pratoId: string;
  nome: string;
  quantidade: number;
};

export type NovoComboForm = {
  nome: string;
  descricao: string;
  preco: number;
  imagem: File | null;
  pratos: PratoComboForm[];
};

type ConteudoProps = {
  onClose: () => void;
  onSalvar: (dados: NovoComboForm) => void;
  comboParaEditar?: Combo | null;
};

function calcularTotalPratos(
  itens: PratoComboForm[],
  disponiveis: Prato[]
): number {
  return itens.reduce((acc, item) => {
    const prato = disponiveis.find((p) => p.getId() === item.pratoId);
    if (!prato) return acc;
    return acc + prato.getPreco() * item.quantidade;
  }, 0);
}

function NovoComboModalConteudo({
  onClose,
  onSalvar,
  comboParaEditar,
}: ConteudoProps) {
  const pratosDisponiveis = useMemo(
    () =>
      cardapio.filter(
        (item): item is Prato =>
          item instanceof Prato && item.getCategoria() !== CategoriaPrato.COMBOS
      ),
    []
  );

  const [nome, setNome] = useState(() => comboParaEditar?.getNome() ?? "");
  const [descricao, setDescricao] = useState(
    () => comboParaEditar?.getDescricao() ?? ""
  );
  const [preco, setPreco] = useState<number>(
    () => comboParaEditar?.getPreco() ?? 0
  );
  const [pratos, setPratos] = useState<PratoComboForm[]>(() =>
    comboParaEditar
      ? comboParaEditar.getPratos().map((prato) => ({
          pratoId: prato.getId(),
          nome: prato.getNome(),
          quantidade: 1,
        }))
      : []
  );
  const [busca, setBusca] = useState("");
  const [dropdown, setDropdown] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const [imagem, setImagem] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(
    () => comboParaEditar?.getImagem() ?? null
  );

  const inputFileRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const pratosFiltrados =
    busca.trim() === ""
      ? pratosDisponiveis
      : pratosDisponiveis.filter((p) =>
          p.getNome().toLowerCase().includes(busca.trim().toLowerCase())
        );

  function atualizarPratos(
    transformador: (prev: PratoComboForm[]) => PratoComboForm[]
  ) {
    setPratos((prev) => {
      const proximos = transformador(prev);
      if (!comboParaEditar) {
        setPreco(calcularTotalPratos(proximos, pratosDisponiveis));
      }
      return proximos;
    });
  }

  function adicionarPrato(prato: Prato) {
    const existe = pratos.some((p) => p.pratoId === prato.getId());
    if (existe) {
      setErro("Esse prato já foi adicionado ao combo.");
      return;
    }

    atualizarPratos((prev) => [
      ...prev,
      {
        pratoId: prato.getId(),
        nome: prato.getNome(),
        quantidade: 1,
      },
    ]);

    setBusca("");
    setDropdown(false);
    setErro(null);
  }

  function handleAdicionarBusca() {
    if (!busca.trim()) {
      setDropdown(true);
      return;
    }

    const exato = pratosFiltrados.find(
      (p) => p.getNome().toLowerCase() === busca.trim().toLowerCase()
    );
    const alvo =
      exato ?? (pratosFiltrados.length === 1 ? pratosFiltrados[0] : null);

    if (!alvo) {
      setDropdown(true);
      setErro("Selecione um prato da lista para adicionar.");
      return;
    }

    adicionarPrato(alvo);
  }

  function removerPrato(id: string) {
    atualizarPratos((prev) => prev.filter((p) => p.pratoId !== id));
  }

  function alterarQuantidade(id: string, qtd: number) {
    const quantidadeSegura = Number.isNaN(qtd) ? 1 : Math.max(1, qtd);
    atualizarPratos((prev) =>
      prev.map((p) =>
        p.pratoId === id ? { ...p, quantidade: quantidadeSegura } : p
      )
    );
  }

  function validarFormulario(): boolean {
    if (nome.trim().length < 3) {
      setErro("O nome do combo precisa ter pelo menos 3 caracteres.");
      return false;
    }

    if (pratos.length === 0) {
      setErro("Adicione pelo menos um prato ao combo.");
      return false;
    }

    if (preco <= 0) {
      setErro("O preço precisa ser maior que zero.");
      return false;
    }

    setErro(null);
    return true;
  }

  function salvar() {
    if (!validarFormulario()) return;

    onSalvar({
      nome: nome.trim(),
      descricao: descricao.trim(),
      preco,
      imagem,
      pratos,
    });

    onClose();
  }

  return (
    <div className="npm-overlay" role="dialog" aria-modal="true">
      <div className="npm-container">
        {/* HEADER */}
        <div className="npm-header">
          <h2>{comboParaEditar ? "Editar combo" : "Adicionar combo"}</h2>
          <button
            type="button"
            className="npm-close"
            onClick={onClose}
            aria-label="Fechar modal"
          >
            ✕
          </button>
        </div>

        {/* TOPO: IMAGEM + CAMPOS */}
        <div className="ncm-top-grid">
          <button
            type="button"
            className="npm-upload-box ncm-upload-box"
            onClick={() => inputFileRef.current?.click()}
            aria-label="Selecionar imagem do combo"
          >
            {preview ? (
              <img
                src={preview}
                alt="Preview do combo"
                className="npm-upload-preview"
              />
            ) : (
              <span className="npm-upload-plus">+</span>
            )}

            <input
              ref={inputFileRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                setImagem(file);

                const reader = new FileReader();
                reader.onloadend = () => {
                  setPreview(reader.result as string);
                };
                reader.readAsDataURL(file);
              }}
            />
          </button>

          <div className="ncm-fields">
            <input
              className="npm-input"
              placeholder="Nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />

            <input
              className="npm-input"
              placeholder="Descrição curta"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
            />

            <input
              type="number"
              min="0"
              step="0.01"
              className="npm-input"
              placeholder="Preço"
              value={preco || ""}
              onChange={(e) => setPreco(Number(e.target.value) || 0)}
            />
          </div>
        </div>

        {/* BUSCA + ADD */}
        <div className="npm-search-row">
          <div className="npm-dropdown" ref={dropdownRef}>
            <input
              className="npm-input"
              placeholder="Buscar pratos"
              value={busca}
              onFocus={() => setDropdown(true)}
              onChange={(e) => {
                setBusca(e.target.value);
                setDropdown(true);
                setErro(null);
              }}
            />

            {dropdown && (
              <div className="npm-dropdown-list">
                {pratosFiltrados.map((prato) => (
                  <button
                    type="button"
                    key={prato.getId()}
                    className="npm-dropdown-item"
                    onMouseDown={() => adicionarPrato(prato)}
                  >
                    {prato.getNome()}
                  </button>
                ))}

                {pratosFiltrados.length === 0 && (
                  <div className="npm-dropdown-empty">
                    Nenhum prato encontrado
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            className="npm-btn-add"
            onClick={handleAdicionarBusca}
          >
            + add
          </button>
        </div>

        {/* LISTA DO COMBO */}
        <div className="npm-ingredients-box ncm-items-box">
          {pratos.length === 0 ? (
            <p className="npm-ingredients-empty">
              Nenhum prato adicionado ao combo ainda.
            </p>
          ) : (
            pratos.map((prato) => (
              <div key={prato.pratoId} className="ncm-item-row">
                <strong className="ncm-item-nome" title={prato.nome}>
                  {prato.nome}
                </strong>

                <label className="ncm-item-qtd">
                  <span>Quantidade (unidade)</span>
                  <input
                    type="number"
                    min="1"
                    className="ncm-qtd-input"
                    value={prato.quantidade}
                    onChange={(e) =>
                      alterarQuantidade(prato.pratoId, Number(e.target.value))
                    }
                  />
                </label>

                <button
                  type="button"
                  className="npm-ing-remove"
                  onClick={() => removerPrato(prato.pratoId)}
                  aria-label={`Remover ${prato.nome}`}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {erro && <p className="npm-error">{erro}</p>}

        {/* FOOTER */}
        <div className="npm-footer ncm-footer">
          <button
            type="button"
            className="npm-btn-save"
            onClick={salvar}
          >
            {comboParaEditar ? "Salvar Alterações" : "Adicionar ao Catálogo"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function NovoComboModal({
  aberto,
  onClose,
  onSalvar,
  comboParaEditar,
}: Props) {
  if (!aberto) return null;

  const chaveModal = comboParaEditar
    ? `edit-${comboParaEditar.getId()}`
    : "novo";

  return (
    <NovoComboModalConteudo
      key={chaveModal}
      onClose={onClose}
      onSalvar={onSalvar}
      comboParaEditar={comboParaEditar}
    />
  );
}