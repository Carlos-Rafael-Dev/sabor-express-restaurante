import { useState, useRef, useEffect } from "react";
import { Prato } from "../../domain/entities/Prato";
import { cardapio } from "../../data/cardapio";
import type { Combo } from "../../domain/entities/Combo";
import { CategoriaPrato } from "../../domain/enums/CategoriaPrato";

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

export default function NovoComboModal({
  aberto,
  onClose,
  onSalvar,
  comboParaEditar,
}: Props) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState<number>(0);
  const [pratos, setPratos] = useState<PratoComboForm[]>([]);
  const [busca, setBusca] = useState("");
  const [dropdown, setDropdown] = useState(false);

  const [imagem, setImagem] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const inputFileRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null)
  

  useEffect(() => {
    if (!aberto) {
      resetarFormulario();
    }
  }, [aberto]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        inputFileRef.current &&
        !inputFileRef.current.contains(event.target as Node)
      ) {
        setDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // carregar formulario para edicao
  useEffect(() => {
    if (!aberto || !comboParaEditar) return;
  
    setNome(comboParaEditar.getNome());
    setDescricao(comboParaEditar.getDescricao());
    setPreco(comboParaEditar.getPreco());

    setPreview(comboParaEditar.getImagem());
    setImagem(null);
  
    const pratosDoCombo = comboParaEditar.getPratos().map((prato) => ({
      pratoId: prato.getId(),
      nome: prato.getNome(),
      quantidade: 1
    }));
  
    setPratos(pratosDoCombo);
  
  }, [comboParaEditar, aberto]);

  // carrega preços dos pratos
  useEffect(() => {

    if(comboParaEditar) return
  
    const total = calcularPrecoCombo()
  
    setPreco(total)
  
  },[pratos])

  if (!aberto) return null;

  const pratosDisponiveis = cardapio.filter(
    (item) => item.getCategoria() !== CategoriaPrato.COMBOS
  );

  const pratosFiltrados =
    busca.trim() === ""
      ? pratosDisponiveis
      : pratosDisponiveis.filter((p) =>
          p.getNome().toLowerCase().includes(busca.toLowerCase())
        );

  function resetarFormulario() {
    setNome("");
    setDescricao("");
    setPreco(0);
    setBusca("");
    setImagem(null);
    setPratos([]);
    setDropdown(false);
    setPreview(null)
  }

  function adicionarPrato(prato: Prato) {
    const existe = pratos.some((p) => p.pratoId === prato.getId());

    if (existe) return;

    setPratos((prev) => [
      ...prev,
      {
        pratoId: prato.getId(),
        nome: prato.getNome(),
        quantidade: 1,
      },
    ]);

    setBusca("");
    setDropdown(false);
  }

  function removerPrato(id: string) {
    setPratos((prev) => prev.filter((p) => p.pratoId !== id));
  }

  function alterarQuantidade(id: string, qtd: number) {
    setPratos((prev) =>
      prev.map((p) => (p.pratoId === id ? { ...p, quantidade: qtd } : p))
    );
  }

  function salvar() {
    onSalvar({
      nome,
      descricao,
      preco,
      imagem,
      pratos,
    });

    onClose();
  }

  function calcularPrecoCombo(): number {

    return pratos.reduce((total, item) => {
  
      const prato = cardapio.find(
        p => p instanceof Prato && p.getId() === item.pratoId
      ) as Prato | undefined
  
      if (!prato) return total
  
      return total + prato.getPreco() * item.quantidade
  
    },0)
  
  }

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h2>{comboParaEditar ? "Editar combo" : "Adicionar combo"}</h2>
          <button onClick={onClose}>X</button>
        </div>

        <div className="modal-body">
          <div
            className="imagem-upload"
            onClick={() => inputFileRef.current?.click()}
          >
            {preview ? (
              <img src={preview} className="imagem-preview" />
            ) : (
              <span>+</span>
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
          </div>

          <div className="form-area">
            <input
              placeholder="Nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />

            <input
              placeholder="Descrição curta"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
            />

            <input
              type="number"
              placeholder="Preço"
              value={preco || ""}
              onChange={(e) => setPreco(Number(e.target.value))}
            />
          </div>
        </div>

        {/* BUSCA PRATOS */}

        <div className="ingredientes-area">
          <div className="pratos-header" ref={dropdownRef}>
            <input
              placeholder="Buscar pratos"
              value={busca}
              onClick={() => setDropdown(true)}
              onChange={(e) => {
                setBusca(e.target.value);
                setDropdown(true);
              }}
            />

            <button>+ add</button>
          </div>

          {dropdown && (
            <div className="dropdown-lista-pratos">
              {pratosFiltrados.map((prato) => (
                <div
                  key={prato.getId()}
                  className="dropdown-item"
                  onMouseDown={() => adicionarPrato(prato)}
                >
                  {prato.getNome()}
                </div>
              ))}
            </div>
          )}

          {/* LISTA DO COMBO */}

          <div className="lista-ingredientes">
            {pratos.map((prato) => (
              <div key={prato.pratoId} className="ingrediente-item">
                <strong>{prato.nome}</strong>

                <span>Quantidade (unidade)</span>

                <input
                  type="number"
                  min="1"
                  value={prato.quantidade}
                  onChange={(e) =>
                    alterarQuantidade(prato.pratoId, Number(e.target.value))
                  }
                />

                <button onClick={() => removerPrato(prato.pratoId)}>X</button>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-salvar" onClick={salvar}>
            {comboParaEditar ? "Salvar Alterações" : "Adicionar ao Catálogo"}
          </button>
        </div>
      </div>
    </div>
  );
}
