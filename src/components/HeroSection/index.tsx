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
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero-overlay">
        <div className="hero-conteudo">
          <h1>
            Comida saudável,
            <br />
            no seu <span className="hero-destaque">ritmo</span>
          </h1>
          <p>
            Receitas saborosas e balanceadas entregues onde você estiver.
          </p>
          <Button className="btn-primary hero-cta" onClick={handleClick}>
            Ver Cardápio
          </Button>
        </div>
      </div>
    </section>
  );
}