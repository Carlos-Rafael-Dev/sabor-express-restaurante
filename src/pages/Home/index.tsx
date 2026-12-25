import { Prato } from "../../domain/entities/Prato";
import { cardapio } from "../../data/cardapio";
import { usePedido } from "../../hooks/usePedido";
import Header from "../../components/Header";
import { useMemo, useState } from "react";
import IngredientesModal from "../../components/IngredientesModal/IngredientesModal";
import { ItemPedido } from "../../domain/entities/ItemPedido";
import { CategoriaPrato } from "../../domain/enums/CategoriaPrato";
import CategoryFilter from "../../components/CategoryFilter";
import FlowTicker from "../../components/FlowTicker";
import SobreSection from "../../components/SobreSection";
import ContatoSection from "../../components/ContatoSection";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import MenuCarousel from "../../components/MenuCarousel";
import "../../styles/index.css"

export default function Home() {
  const {
    adicionarOuIncrementar,
    adicionarItem,
    pratoJaNoCarrinho,
    quantidadeNoCarrinho,
  } = usePedido();

  const [modalAberto, setModalAberto] = useState(false);
  const [pratoSelecionado, setPratoSelecionado] = useState<Prato | null>(null);
  const [categoriaSelecionada, setCategoriaSelecionada] =
    useState<CategoriaPrato>(CategoriaPrato.SALADAS);

  // MOCK BACKEND
  // futuramente virá da API
  const rankingVendas = useMemo(() => {
    return new Map<string, number>([
      ["p1", 500],
      ["p6", 95],
      ["p13", 140],
      ["p17", 180],
      ["c1", 210],
    ]);
  }, []);

  const cardapioFiltrado = cardapio.filter((prato) => {
    return prato.getCategoria() === categoriaSelecionada;
  });

  function handleAddPrato(prato: Prato) {
    adicionarOuIncrementar(prato);
  }

  function handleVerIngredientes(prato: Prato) {
    setPratoSelecionado(prato);
    setModalAberto(true);
  }

  function handleSalvarPersonalizacao(pratoPersonalizado: Prato) {
    const item = new ItemPedido(pratoSelecionado!, pratoPersonalizado, 1);

    adicionarItem(item);

    setModalAberto(false);
    setPratoSelecionado(null);
  }

  return (
    <>
      <Header />

<main className="home-main">
  <HeroSection />

  <FlowTicker />

  <section id="cardapio" className="cardapio-section">
    <h2 className="cardapio-titulo">Explore o cardápio</h2>

    <CategoryFilter
      categoriaAtiva={categoriaSelecionada}
      onSelecionar={setCategoriaSelecionada}
    />

    <MenuCarousel
      itens={cardapioFiltrado}
      rankingVendas={rankingVendas}
      onAdd={handleAddPrato}
      onVerIngredientes={handleVerIngredientes}
      pratoJaNoCarrinho={pratoJaNoCarrinho}
      quantidadeNoCarrinho={quantidadeNoCarrinho}
    />
  </section>

  <SobreSection />
  <ContatoSection />
</main>

<Footer />

      {modalAberto && pratoSelecionado && (
        <IngredientesModal
          prato={pratoSelecionado}
          aberto={modalAberto}
          onFechar={() => setModalAberto(false)}
          onSalvar={handleSalvarPersonalizacao}
        />
      )}
    </>
  );
}