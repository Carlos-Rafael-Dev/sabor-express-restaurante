import { useEffect, useState, useRef } from "react";
import { CategoriaPrato } from "../../domain/enums/CategoriaPrato";
import { INGREDIENTES_BASE } from "../../data/listaDeIngredientes";
import { Prato } from "../../domain/entities/Prato";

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

  // Resetar ao fechar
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

  // Carregar dados ao editar
  useEffect(() => {
    if (!aberto || !pratoParaEditar) return;

    setCategoria(pratoParaEditar.getCategoria());
    setNome(pratoParaEditar.getNome());
    setDescricao(pratoParaEditar.getDescricao());
    setPreco(pratoParaEditar.getPreco());

    setPreviewImagem(pratoParaEditar.getImagem())
    setImagem(null)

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

    // Verificação robusta contra duplicados (por ID E nome)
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

    // Limpa seleção após adicionar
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
      selecionado: false,
    }))
  );

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        {/* HEADER */}
        <div className="modal-header">
          <h2>{pratoParaEditar ? "Editar prato" : "Adicionar prato"}</h2>
          <button onClick={onClose}>X</button>
        </div>

        {/* BODY */}
        <div className="modal-body">
          <div
            className="imagem-upload"
            onClick={() => inputFileRef.current?.click()}
          >
            {previewImagem ? (
              <img
                src={previewImagem}
                alt="Preview"
                className="imagem-preview"
              />
            ) : (
              <span>+</span>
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
          </div>

          <div className="form-area">
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value as CategoriaPrato)}
            >
              <option value="" disabled>
                Selecione uma categoria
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
              placeholder="Nome do prato"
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
              min="0"
              step="0.01"
              placeholder="Preço"
              value={preco || ""}
              onChange={(e) => setPreco(Number(e.target.value) || 0)}
            />
          </div>
        </div>

        {/* INGREDIENTES */}
        <div className="ingredientes-area">
          <div className="ingredientes-header">
            <span>Ingredientes</span>

            <div className="ingrediente-dropdown" ref={dropdownRef}>
              <input
                placeholder="Buscar ingrediente"
                value={busca}
                onFocus={() => setDropdownAberto(true)}
                onChange={(e) => {
                  setBusca(e.target.value);
                  setDropdownAberto(true);
                  setIngredienteSelecionado(null);
                }}
              />

              {dropdownAberto && (
                <div className="dropdown-lista">
                  {ingredientesFiltrados.map((item) => (
                    <div
                      key={item.id}
                      className={`dropdown-item ${
                        ingredienteSelecionado?.id === item.id
                          ? "selecionado"
                          : ""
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
                    </div>
                  ))}

                  {ingredientesFiltrados.length === 0 && (
                    <div className="dropdown-item vazio">
                      Nenhum ingrediente encontrado
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* BOTÃO DE ADICIONAR (ANTI-CLIQUES ACIDENTAIS) */}
            <button
              className="btn-adicionar-ingrediente"
              onClick={adicionarIngredienteManual}
            >
              + Add
            </button>
          </div>

          {/* LISTA DE INGREDIENTES ADICIONADOS */}
          <div className="lista-ingredientes">
            {ingredientes.map((ing, index) => (
              <div key={index} className="ingrediente-item">
                {ing.imagem && (
                  <img
                    src={ing.imagem}
                    alt={ing.nome}
                    className="ingrediente-preview-img"
                  />
                )}

                <input value={ing.nome} readOnly className="ingrediente-nome" />

                <input
                  type="number"
                  placeholder="0"
                  value={ing.peso === 0 ? "" : ing.peso}
                  onChange={(e) =>
                    atualizarIngrediente(index, "peso", Number(e.target.value))
                  }
                />

                {/* Calculo automatico de kcal*/}
                <div className="kcal-info">
                  {((ing.peso * ing.kcalPor100g) / 100).toFixed(0)} kcal
                </div>

                <label>
                  Obrigatório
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

                <button onClick={() => removerIngrediente(index)}>X</button>
              </div>
            ))}
          </div>
        </div>

        {/* ERRO */}
        {erro && <p className="form-erro">{erro}</p>}

        {/* FOOTER */}
        <div className="modal-footer">
          <div className="kcal-total">
            Total: {pratoPreview.kcalTotal.toFixed(0)}
          </div>

          <button className="btn-salvar" onClick={handleSalvar}>
            {pratoParaEditar ? "Salvar Alterações" : "Adicionar ao Catálogo"}
          </button>
        </div>
      </div>
    </div>
  );
}
