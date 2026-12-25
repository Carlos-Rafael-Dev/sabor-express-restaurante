import { buscarIngrediente } from "../../data/listaDeIngredientes";
import type { IngredientePrato } from "../../domain/valueObjects/IngredientePrato";

type Props = {
  ingrediente: IngredientePrato;
  onToggle: () => void;
};

export default function IngredienteItem({ ingrediente, onToggle }: Props) {
  const base = buscarIngrediente(ingrediente.ingredienteId);

  if (!base) return null;

  const isObrigatorio = Boolean(ingrediente.obrigatorio);
  const selecionado = ingrediente.selecionado ?? true;
  const isRemovido = !selecionado && !isObrigatorio;
  const kcal = Math.round((ingrediente.quantidade * base.kcalPor100g) / 100);

  return (
    <div
      className={`ingrediente-item ${isRemovido ? "removido" : ""} ${
        isObrigatorio ? "obrigatorio" : ""
      }`}
    >
      <img
        className="ingrediente-imagem"
        src={base.imagem}
        alt={base.nome}
      />

      <div className="ingrediente-info">
        <strong className="ingrediente-nome">{base.nome}</strong>
        <span className="ingrediente-qtd">{ingrediente.quantidade} gramas</span>
        <span className="ingrediente-kcal">{kcal} kcal</span>
      </div>

      <label className="ingrediente-acao">
        <span className="acao-texto">
          {isObrigatorio ? "Obrigatório" : isRemovido ? "Removido" : "Remover"}
        </span>

        {!isObrigatorio && (
          <input
            type="checkbox"
            className="acao-checkbox"
            checked={isRemovido}
            onChange={onToggle}
            aria-label={`Remover ${base.nome}`}
          />
        )}
      </label>
    </div>
  );
}