import { buscarIngrediente } from "../../data/listaDeIngredientes";
import type { IngredientePrato } from "../../domain/valueObjects/IngredientePrato";

type Props = {
  ingrediente: IngredientePrato;
  onToggle: () => void;
};

export default function IngredienteItem({ ingrediente, onToggle }: Props) {
  const base = buscarIngrediente(ingrediente.ingredienteId);

  if (!base) return null;

  const isObrigatorio = ingrediente.obrigatorio;
  const isRemovido = !ingrediente.selecionado && !ingrediente.obrigatorio;

  return (
    <div className={`ingrediente-item ${isRemovido ? "removido" : ""}`}>
      <img className="ingrediente-imagem" src={base.imagem} alt={base.nome} />

      <div className="ingrediente-info">
        <strong
          style={{
            textDecoration: ingrediente.selecionado ? "none" : "line-through",
            opacity: ingrediente.selecionado ? 1 : 0.6,
          }}
        >
          {base.nome}
        </strong>

        <span
          style={{
            textDecoration: ingrediente.selecionado ? "none" : "line-through",
            opacity: ingrediente.selecionado ? 1 : 0.6,
          }}
        >
          {ingrediente.quantidade} g
        </span>
      </div>

      <span className="kcal">
        🔥 {(ingrediente.quantidade * base.kcalPor100g) / 100} kcal
      </span>

      <div className="check-selecao">
        {isObrigatorio && <span className="tag obrigatorio">Obrigatório</span>}

        {isRemovido && <span className="tag removido">Removido</span>}

        <input
          type="checkbox"
          checked={ingrediente.selecionado ?? true}
          disabled={ingrediente.obrigatorio}
          onChange={onToggle}
        />
      </div>
    </div>
  );
}
