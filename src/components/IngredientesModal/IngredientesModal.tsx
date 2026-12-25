import { useEffect, useState } from "react";
import type { Prato } from "../../domain/entities/Prato";
import Button from "../Button";
import IngredienteItem from "./IngredienteItem";
import { Combo } from "../../domain/entities/Combo";
import "../../styles/ingredientes-modal.css";

type Props = {
  prato: Prato;
  aberto: boolean;
  onFechar: () => void;
  onSalvar: (prato: Prato) => void;
};

export default function IngredientesModal({
  prato,
  aberto,
  onFechar,
  onSalvar,
}: Props) {
  const [pratoEditado, setPratoEditado] = useState<Prato | null>(null);
  const [pratosCombo, setPratosCombo] = useState<Prato[]>([]);
  const [pratoSelecionadoId, setPratoSelecionadoId] = useState<string | null>(
    null
  );

  const pratoSelecionado =
    pratosCombo.find((p) => p.getId() === pratoSelecionadoId) ?? null;

  useEffect(() => {
    if (!aberto) return;

    if (prato instanceof Combo) {
      const clones = prato.getPratos().map((p) => p.clonar());
      setPratosCombo(clones);
      setPratoSelecionadoId(clones[0]?.getId() ?? null);
      setPratoEditado(null);
    } else {
      setPratoEditado(prato.clonar());
      setPratosCombo([]);
      setPratoSelecionadoId(null);
    }
  }, [prato, aberto]);

  if (!aberto) return null;

  function toggleIngrediente(id: string) {
    if (pratoEditado) {
      setPratoEditado((prev) => prev!.toggleIngrediente(id));
    }

    if (pratoSelecionadoId) {
      setPratosCombo((prev) =>
        prev.map((p) =>
          p.getId() === pratoSelecionadoId ? p.toggleIngrediente(id) : p
        )
      );
    }
  }

  function salvar() {
    if (pratoEditado) {
      onSalvar(pratoEditado);
      return;
    }

    if (prato instanceof Combo) {
      const comboPersonalizado = prato.clonarComPratos(pratosCombo);
      onSalvar(comboPersonalizado);
    }
  }

  const ingredientesVisiveis =
    pratoEditado?.getIngredientes() ??
    pratoSelecionado?.getIngredientes() ??
    [];

  const temItemRemovido =
    prato instanceof Combo
      ? pratosCombo.some((p) =>
          p
            .getIngredientes()
            .some((ing) => !ing.obrigatorio && ing.selecionado === false)
        )
      : ingredientesVisiveis.some(
          (ing) => !ing.obrigatorio && ing.selecionado === false
        );

  const pratoParaResumo = pratoEditado ?? pratoSelecionado ?? prato;
  const imagemHero = pratoSelecionado?.getImagem() ?? prato.getImagem();
  const categoriaLabel = String(prato.getCategoria());

  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-prato-titulo"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="modal-hero">
          <div className="modal-hero__meta">
            <span className="modal-hero__badge">Personalizar</span>
            <span className="modal-hero__categoria">{categoriaLabel}</span>
          </div>

          <button
            type="button"
            className="modal-hero__fechar"
            onClick={onFechar}
            aria-label="Fechar modal"
          >
            ✕
          </button>

          <img
            src={imagemHero}
            alt={prato.getNome()}
            className="modal-hero__img"
          />
        </header>

        <div className="modal-body">
          <div className="modal-titulo-bloco">
            <h2 id="modal-prato-titulo">{prato.getNome()}</h2>
            <p className="modal-subtitulo">
              {pratoParaResumo.totalIngredientesSelecionados()} ingredientes
            </p>
            <span className="modal-kcal">
              {Math.round(pratoParaResumo.kcalTotal)} kcal
            </span>
          </div>

          {prato instanceof Combo && (
            <section className="abas-pratos" aria-label="Itens do combo">
              {pratosCombo.map((p) => (
                <button
                  key={p.getId()}
                  type="button"
                  className={p.getId() === pratoSelecionadoId ? "ativo" : ""}
                  onClick={() => setPratoSelecionadoId(p.getId())}
                >
                  {p.getNome()}
                </button>
              ))}
            </section>
          )}

          <section className="lista">
            {ingredientesVisiveis.map((ingrediente) => (
              <IngredienteItem
                key={ingrediente.ingredienteId}
                ingrediente={ingrediente}
                onToggle={() => toggleIngrediente(ingrediente.ingredienteId)}
              />
            ))}
          </section>
        </div>

        {temItemRemovido && (
          <footer className="modal-footer">
            <Button type="button" onClick={salvar}>
              Salvar personalização
            </Button>
          </footer>
        )}
      </div>
    </div>
  );
}