import espacoImg from "../../assets/espaco-sabor-express.png";
import embalagemImg from "../../assets/embalagem-sabor-express.png";

export default function SobreSection() {
  return (
    <section id="sobre" className="sobre-section">
      <div className="sobre-imagem">
        <img src={espacoImg} alt="Espaço Sabor Express" />
      </div>
      <div className="sobre-conteudo">
        <img
          src={embalagemImg}
          alt="Embalagem Sabor Express"
          className="sobre-box-img"
        />
        <h2>
          Seu <span className="texto-destaque-laranja">bem-estar</span> é
          importante para nós
        </h2>
        <p>
          Na <strong>SaborExpress</strong> acreditamos que comer bem deve ser
          simples, prático e saboroso. Levamos refeições frescas, balanceadas e
          preparadas com ingredientes selecionados direto até você.
        </p>
        <p>
          Nosso compromisso é unir saúde, conveniência e sabor para transformar
          sua rotina em uma experiência leve e nutritiva.
        </p>
      </div>
    </section>
  );
}