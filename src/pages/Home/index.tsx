import Button from "../../components/Button";
import { Prato } from "../../domain/entities/Prato";
import MenuItem from "../../components/MenuItem";
import { cardapio } from "../../data/cardapio";
import { usePedido } from "../../hooks/usePedido";
import Header from "../../components/Header";
import { useMemo, useState } from "react";
import IngredientesModal from "../../components/IngredientesModal/IngredientesModal";
import { ItemPedido } from "../../domain/entities/ItemPedido";
import { CategoriaPrato } from "../../domain/enums/CategoriaPrato";
import CategoryFilter from "../../components/CategoryFilter";
import FlowTicker from "../../components/FlowTicker";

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

      <section>
        <h1>Comida saudável para sua rotina</h1>
        <p>Escolha, peça e aproveite sem complicação.</p>
        <Button>Ver cardápio</Button>
      </section>

      <FlowTicker />

      <section>
        <h2>Cardápio</h2>

        <CategoryFilter
          categoriaAtiva={categoriaSelecionada}
          onSelecionar={setCategoriaSelecionada}
        />

        {cardapioFiltrado.map((prato) => (
          <MenuItem
            key={prato.getId()}
            prato={prato}
            rankingVendas={rankingVendas}
            onAdd={handleAddPrato}
            onVerIngredientes={handleVerIngredientes}
            ativo={pratoJaNoCarrinho(prato)}
            quantidade={quantidadeNoCarrinho(prato)}
          />
        ))}
      </section>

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
