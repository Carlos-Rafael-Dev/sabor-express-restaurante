import Button from "../Button";
import heroBg from "../../assets/hero-bg.png";

interface HeroSectionProps {
  onVerCardapio?: () => void;
}

export default function HeroSection({ onVerCardapio }: HeroSectionProps) {
  function handleClick() {
    if (onVerCardapio) {
      onVerCardapio();
      return;
    }

    const el = document.getElementById("cardapio");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      className="hero-section"
      aria-labelledby="hero-titulo"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero-overlay">
        <div className="hero-conteudo">
          <h1 id="hero-titulo">
            Comida saudável,
            <br />
            no seu <span className="hero-destaque">ritmo</span>
          </h1>
          <p>
            Receitas saborosas e balanceadas entregues onde você estiver em
            João Pessoa, PB.
          </p>
          <Button
            className="btn-primary hero-cta"
            onClick={handleClick}
            aria-label="Ver cardápio saudável do Sabor Express em João Pessoa"
          >
            Ver Cardápio
          </Button>
        </div>
      </div>
    </section>
  );
}