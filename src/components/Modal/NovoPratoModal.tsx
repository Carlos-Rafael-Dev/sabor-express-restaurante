import { useEffect, useState, useRef } from "react";
import { CategoriaPrato } from "../../domain/enums/CategoriaPrato";
import { INGREDIENTES_BASE } from "../../data/listaDeIngredientes";
import { Prato } from "../../domain/entities/Prato";
import "../../styles/novo-prato-modal.css";

type Props = {
  aberto: boolean;
  onClose: () => void;
  onSalvar: (dados: NovoPratoForm) => void;
  pratoParaEditar?: Prato | null;
};

export type NovoPratoForm = {
  categoria: CategoriaPrato;
  nome: string;
  descricao: string;
  preco: number;
  ingredientes: IngredienteForm[];
  imagem: File | null;
};

type IngredienteForm = {
  id: string;
  nome: string;
  imagem: string;
  peso: number;
  obrigatorio: boolean;
  kcalPor100g: number;
};

export function NovoPratoModal({
  aberto,
  onClose,
  onSalvar,
  pratoParaEditar,
}: Props) {
  const [categoria, setCategoria] = useState<CategoriaPrato | "">("");
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState<number>(0);
  const [ingredientes, setIngredientes] = useState<IngredienteForm[]>([]);
  const [erro, setErro] = useState<string | null>(null);

  // Dropdown
  const [dropdownAberto, setDropdownAberto] = useState(false);
  const [busca, setBusca] = useState("");
  const [ingredienteSelecionado, setIngredienteSelecionado] = useState<{
    id: string;
    nome: string;
    imagem: string;
    kcalPor100g: number;
  } | null>(null);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const [imagem, setImagem] = useState<File | null>(null);
  const [previewImagem, setPreviewImagem] = useState<string | null>(null);
  const inputFileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!aberto) {
      resetarFormulario();
    }
  }, [aberto]);

  useEffect(() => {
    function handleClickFora(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownAberto(false);
      }
    }

    document.addEventListener("mousedown", handleClickFora);
    return () => {
      document.removeEventListener("mousedown", handleClickFora);
    };
  }, []);

  useEffect(() => {
    if (!aberto || !pratoParaEditar) return;

    setCategoria(pratoParaEditar.getCategoria());
    setNome(pratoParaEditar.getNome());
    setDescricao(pratoParaEditar.getDescricao());
    setPreco(pratoParaEditar.getPreco());
    setPreviewImagem(pratoParaEditar.getImagem());
    setImagem(null);

    const ingredientesFormatados = pratoParaEditar
      .getIngredientes()
      .map((ing) => {
        const base = INGREDIENTES_BASE.find((i) => i.id === ing.ingredienteId);
        return {
          id: ing.ingredienteId,
          nome: base?.nome ?? "",
          imagem: base?.imagem ?? "",
          peso: ing.quantidade,
          obrigatorio: ing.obrigatorio,
          kcalPor100g: base?.kcalPor100g ?? 0,
        };
      });

    setIngredientes(ingredientesFormatados);
  }, [aberto, pratoParaEditar]);

  function resetarFormulario() {
    setCategoria("");
    setNome("");
    setDescricao("");
    setPreco(0);
    setIngredientes([]);
    setErro(null);
    setBusca("");
    setDropdownAberto(false);
    setIngredienteSelecionado(null);
    setImagem(null);
    setPreviewImagem(null);
  }

  if (!aberto) return null;

  function adicionarIngredienteManual() {
    if (!ingredienteSelecionado) {
      setErro("Selecione um ingrediente antes de adicionar.");
      return;
    }

    const jaExiste = ingredientes.some(
      (ing) =>
        ing.id === ingredienteSelecionado.id ||
        ing.nome.toLowerCase().trim() ===
          ingredienteSelecionado.nome.toLowerCase().trim()
    );

    if (jaExiste) {
      setErro("Esse ingrediente já foi adicionado à lista.");
      setBusca("");
      setIngredienteSelecionado(null);
      return;
    }

    setIngredientes((prev) => [
      ...prev,
      {
        id: ingredienteSelecionado.id,
        nome: ingredienteSelecionado.nome,
        imagem: ingredienteSelecionado.imagem,
        peso: 0,
        obrigatorio: false,
        kcalPor100g: ingredienteSelecionado.kcalPor100g,
      },
    ]);

    setBusca("");
    setIngredienteSelecionado(null);
    setErro(null);
  }

  function atualizarIngrediente(
    index: number,
    campo: keyof IngredienteForm,
    valor: string | number | boolean
  ) {
    setIngredientes((prev) => {
      const copia = [...prev];
      copia[index] = { ...copia[index], [campo]: valor };
      return copia;
    });
  }

  function removerIngrediente(index: number) {
    setIngredientes((prev) => prev.filter((_, i) => i !== index));
  }

  function validarFormulario(): boolean {
    if (nome.trim().length < 3) {
      setErro("O nome precisa ter pelo menos 3 caracteres.");
      return false;
    }

    if (!categoria) {
      setErro("Selecione uma categoria para o prato.");
      return false;
    }

    if (preco <= 0) {
      setErro("O preço precisa ser maior que zero.");
      return false;
    }

    if (ingredientes.some((i) => !i.nome || i.peso <= 0)) {
      setErro("Todos os ingredientes precisam ter nome e peso válido.");
      return false;
    }

    setErro(null);
    return true;
  }

  function filtrarIngredientes(texto: string) {
    const termo = texto.trim().toLowerCase();
    if (!termo) return INGREDIENTES_BASE;

    return INGREDIENTES_BASE.filter((ing) =>
      (ing.nome ?? "").toLowerCase().includes(termo)
    );
  }

  function handleSalvar() {
    if (!validarFormulario()) return;
    if (!categoria) return;

    onSalvar({
      categoria,
      nome: nome.trim(),
      descricao: descricao.trim(),
      preco,
      ingredientes,
      imagem,
    });

    resetarFormulario();
    onClose();
  }

  const ingredientesFiltrados = filtrarIngredientes(busca);

  const pratoPreview = new Prato(
    "preview",
    previewImagem ?? "",
    nome,
    descricao,
    preco,
    categoria as CategoriaPrato,
    ingredientes.map((ing) => ({
      ingredienteId: ing.id,
      quantidade: ing.peso,
      obrigatorio: ing.obrigatorio,
      selecionado: true,
    }))
  );

  return (
    <div className="npm-overlay" role="dialog" aria-modal="true">
      <div className="npm-container">
        {/* HEADER */}
        <div className="npm-header">
          <h2>{pratoParaEditar ? "Editar prato" : "Adicionar prato"}</h2>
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
        <div className="npm-top-grid">
          <button
            type="button"
            className="npm-upload-box"
            onClick={() => inputFileRef.current?.click()}
            aria-label="Selecionar imagem do prato"
          >
            {previewImagem ? (
              <img
                src={previewImagem}
                alt="Preview do prato"
                className="npm-upload-preview"
              />
            ) : (
              <span className="npm-upload-plus">+</span>
            )}

            <input
              type="file"
              accept="image/*"
              ref={inputFileRef}
              style={{ display: "none" }}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                setImagem(file);

                const reader = new FileReader();
                reader.onloadend = () => {
                  setPreviewImagem(reader.result as string);
                };
                reader.readAsDataURL(file);
              }}
            />
          </button>

          <div className="npm-fields">
            <select
              className="npm-input npm-select"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value as CategoriaPrato)}
            >
              <option value="" disabled>
                Categoria
              </option>
              {Object.values(CategoriaPrato)
                .filter((cat) => cat !== CategoriaPrato.COMBOS)
                .map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
            </select>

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
              className="npm-input npm-search-input"
              placeholder="Buscar ingredientes"
              value={busca}
              onFocus={() => setDropdownAberto(true)}
              onChange={(e) => {
                setBusca(e.target.value);
                setDropdownAberto(true);
                setIngredienteSelecionado(null);
              }}
            />

            {dropdownAberto && (
              <div className="npm-dropdown-list">
                {ingredientesFiltrados.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={`npm-dropdown-item ${
                      ingredienteSelecionado?.id === item.id ? "is-selected" : ""
                    }`}
                    onMouseDown={() => {
                      setIngredienteSelecionado({
                        id: item.id,
                        nome: item.nome,
                        imagem: item.imagem,
                        kcalPor100g: item.kcalPor100g,
                      });
                      setBusca(item.nome);
                      setDropdownAberto(false);
                    }}
                  >
                    {item.nome}
                  </button>
                ))}

                {ingredientesFiltrados.length === 0 && (
                  <div className="npm-dropdown-empty">
                    Nenhum ingrediente encontrado
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            className="npm-btn-add"
            onClick={adicionarIngredienteManual}
          >
            + add
          </button>
        </div>

        {/* CAIXA DE INGREDIENTES */}
        <div className="npm-ingredients-box">
          {ingredientes.length === 0 ? (
            <p className="npm-ingredients-empty">
              Nenhum ingrediente adicionado ainda.
            </p>
          ) : (
            ingredientes.map((ing, index) => {
              const kcalLinha = (ing.peso * ing.kcalPor100g) / 100;

              return (
                <div key={`${ing.id}-${index}`} className="npm-ing-row">
                  {ing.imagem ? (
                    <img
                      src={ing.imagem}
                      alt={ing.nome}
                      className="npm-ing-img"
                    />
                  ) : (
                    <span className="npm-ing-img-placeholder" />
                  )}

                  <span className="npm-ing-name" title={ing.nome}>
                    {ing.nome}
                  </span>

                  <div className="npm-ing-weight">
                    <span>Peso(g)</span>
                    <input
                      type="number"
                      min="0"
                      className={`npm-weight-input ${
                        ing.peso > 0 ? "has-value" : ""
                      }`}
                      value={ing.peso === 0 ? "" : ing.peso}
                      onChange={(e) =>
                        atualizarIngrediente(
                          index,
                          "peso",
                          Number(e.target.value) || 0
                        )
                      }
                    />
                  </div>

                  <div className="npm-ing-kcal">
                    <strong>{ing.peso > 0 ? kcalLinha.toFixed(0) : "---"}</strong>
                    <span>Kcal</span>
                  </div>

                  <label className="npm-ing-required">
                    <span>Obrigatório?</span>
                    <input
                      type="checkbox"
                      checked={ing.obrigatorio}
                      onChange={(e) =>
                        atualizarIngrediente(
                          index,
                          "obrigatorio",
                          e.target.checked
                        )
                      }
                    />
                  </label>

                  <button
                    type="button"
                    className="npm-ing-remove"
                    onClick={() => removerIngrediente(index)}
                    aria-label={`Remover ${ing.nome}`}
                  >
                    ✕
                  </button>
                </div>
              );
            })
          )}
        </div>

        {erro && <p className="npm-error">{erro}</p>}

        {/* FOOTER */}
        <div className="npm-footer">
          <div className="npm-footer-meta">
            <span className="npm-kcal-summary">
              Total: {pratoPreview.kcalTotal.toFixed(0)} kcal
            </span>
          </div>

          <button
            type="button"
            className="npm-btn-save"
            onClick={handleSalvar}
          >
            {pratoParaEditar ? "Salvar Alterações" : "Adicionar ao Catálogo"}
          </button>
        </div>
      </div>
    </div>
  );
}