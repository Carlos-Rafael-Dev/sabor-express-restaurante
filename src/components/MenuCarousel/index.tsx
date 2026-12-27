import { useCallback, useEffect, useRef, useState } from "react";
import { Prato } from "../../domain/entities/Prato";
import MenuItem from "../MenuItem";

type MenuCarouselProps = {
  itens: Prato[];
  rankingVendas: Map<string, number>;
  onAdd: (prato: Prato) => void;
  onVerIngredientes: (prato: Prato) => void;
  pratoJaNoCarrinho: (prato: Prato) => boolean;
  quantidadeNoCarrinho: (prato: Prato) => number;
};

const GAP = 16;
const PADDING_TRILHO = 8; // 4px de cada lado

// Quanto rolar para avançar uma "página" de cards inteiros
function medirPasso(el: HTMLDivElement) {
  const card = el.querySelector<HTMLElement>(".carousel-slide");
  if (!card) return el.clientWidth;

  const largura = card.offsetWidth + GAP;
  const porPagina = Math.max(
    1,
    Math.floor((el.clientWidth - PADDING_TRILHO + GAP) / largura + 0.01)
  );
  return porPagina * largura;
}

export default function MenuCarousel({
  itens,
  rankingVendas,
  onAdd,
  onVerIngredientes,
  pratoJaNoCarrinho,
  quantidadeNoCarrinho,
}: MenuCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [pagina, setPagina] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(1);

  // Muda só quando os pratos mudam, não a cada novo array vindo do pai
  const chaveItens = itens.map((p) => p.getId()).join("|");

  const atualizar = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) {
      setTotalPaginas(1);
      setPagina(0);
      return;
    }

    const passo = medirPasso(el);
    const total = Math.ceil((maxScroll - 4) / passo) + 1;
    const noFim = el.scrollLeft >= maxScroll - 4;

    setTotalPaginas(total);
    setPagina(
      noFim ? total - 1 : Math.min(total - 1, Math.round(el.scrollLeft / passo))
    );
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    el.scrollTo({ left: 0 });

    const observer = new ResizeObserver(atualizar);
    observer.observe(el);
    el.addEventListener("scroll", atualizar, { passive: true });

    const rafId = window.requestAnimationFrame(atualizar);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      el.removeEventListener("scroll", atualizar);
    };
  }, [chaveItens, atualizar]);

  function irParaPagina(indice: number) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: indice * medirPasso(el) });
  }

  if (itens.length === 0) {
    return <p className="cardapio-vazio">Nenhum item nesta categoria.</p>;
  }

  const temPaginas = totalPaginas > 1;

  return (
    <div className="carousel-wrapper">
      <div className="carousel-viewport">
        {temPaginas && (
          <button
            type="button"
            className="carousel-arrow carousel-arrow--prev"
            onClick={() => irParaPagina(pagina - 1)}
            disabled={pagina === 0}
            aria-label="Itens anteriores"
          >
            ‹
          </button>
        )}

        <div ref={trackRef} className="carousel-track">
          {itens.map((prato) => (
            <div key={prato.getId()} className="carousel-slide">
              <MenuItem
                prato={prato}
                rankingVendas={rankingVendas}
                onAdd={onAdd}
                onVerIngredientes={onVerIngredientes}
                ativo={pratoJaNoCarrinho(prato)}
                quantidade={quantidadeNoCarrinho(prato)}
              />
            </div>
          ))}
        </div>

        {temPaginas && (
          <button
            type="button"
            className="carousel-arrow carousel-arrow--next"
            onClick={() => irParaPagina(pagina + 1)}
            disabled={pagina === totalPaginas - 1}
            aria-label="Próximos itens"
          >
            ›
          </button>
        )}
      </div>

      {temPaginas && (
        <div className="carousel-dots" aria-label="Páginas do cardápio">
          {Array.from({ length: totalPaginas }, (_, idx) => (
            <button
              key={idx}
              type="button"
              aria-current={idx === pagina ? "page" : undefined}
              aria-label={`Página ${idx + 1}`}
              className={`carousel-dot ${idx === pagina ? "is-active" : ""}`}
              onClick={() => irParaPagina(idx)}
            />
          ))}
        </div>
      )}
    </div>
  );
}