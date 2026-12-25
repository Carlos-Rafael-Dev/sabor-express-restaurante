import { useEffect, useRef, useState } from "react";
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

export default function MenuCarousel({
  itens,
  rankingVendas,
  onAdd,
  onVerIngredientes,
  pratoJaNoCarrinho,
  quantidadeNoCarrinho,
}: MenuCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paginaAtual, setPaginaAtual] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(1);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    // Volta o carrossel para o início ao trocar de categoria / lista
    el.scrollTo({ left: 0, behavior: "auto" });
    setPaginaAtual(0);

    function atualizarPaginacao() {
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 4) {
        setTotalPaginas(1);
        setPaginaAtual(0);
        return;
      }

      const passo = Math.max(el.clientWidth * 0.85, 280);
      const paginas = Math.max(1, Math.ceil(maxScroll / passo) + 1);
      setTotalPaginas(paginas);

      const indice = Math.min(
        paginas - 1,
        Math.round((el.scrollLeft / maxScroll) * (paginas - 1))
      );
      setPaginaAtual(indice);
    }

    atualizarPaginacao();
    el.addEventListener("scroll", atualizarPaginacao, { passive: true });
    window.addEventListener("resize", atualizarPaginacao);

    return () => {
      el.removeEventListener("scroll", atualizarPaginacao);
      window.removeEventListener("resize", atualizarPaginacao);
    };
  }, [itens]);

  function rolar(direcao: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;

    const primeiroCard = el.querySelector<HTMLElement>(".carousel-slide");
    const larguraCard = primeiroCard ? primeiroCard.offsetWidth : 320;
    const gap = 16;
    const deslocamento = (larguraCard + gap) * direcao;

    el.scrollBy({ left: deslocamento, behavior: "smooth" });
  }

  function irParaPagina(indice: number) {
    const el = trackRef.current;
    if (!el || totalPaginas <= 1) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    const alvo = (maxScroll / (totalPaginas - 1)) * indice;
    el.scrollTo({ left: alvo, behavior: "smooth" });
  }

  if (itens.length === 0) {
    return <p className="cardapio-vazio">Nenhum item nesta categoria.</p>;
  }

  return (
    <div className="carousel-wrapper">
      <button
        type="button"
        className="carousel-arrow carousel-arrow--prev"
        onClick={() => rolar(-1)}
        aria-label="Itens anteriores"
      >
        ‹
      </button>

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

      <button
        type="button"
        className="carousel-arrow carousel-arrow--next"
        onClick={() => rolar(1)}
        aria-label="Próximos itens"
      >
        ›
      </button>

      {totalPaginas > 1 && (
        <div className="carousel-dots" role="tablist" aria-label="Páginas do cardápio">
          {Array.from({ length: totalPaginas }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === paginaAtual}
              aria-label={`Página ${idx + 1}`}
              className={`carousel-dot ${idx === paginaAtual ? "is-active" : ""}`}
              onClick={() => irParaPagina(idx)}
            />
          ))}
        </div>
      )}
    </div>
  );
}