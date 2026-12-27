import espacoImg from "../../assets/espaco-sabor-express.png";
import embalagemImg from "../../assets/embalagem-sabor-express.png";

export default function SobreSection() {
  return (
    <section
      id="sobre"
      className="sobre-section"
      aria-labelledby="sobre-titulo"
    >
      <div className="sobre-imagem">
        <img
          src={espacoImg}
          alt="Ambiente interno do restaurante Sabor Express em João Pessoa, PB"
          loading="lazy"
        />
      </div>
      <div className="sobre-conteudo">
        <img
          src={embalagemImg}
          alt="Embalagem sustentável de refeição saudável do delivery Sabor Express em João Pessoa"
          className="sobre-box-img"
          loading="lazy"
        />
        <h2 id="sobre-titulo">
          Seu <span className="texto-destaque-laranja">bem-estar</span> em João
          Pessoa é importante para nós
        </h2>
        <p>
          Na <strong>Sabor Express</strong>, acreditamos que comer bem deve ser
          simples, prático e saboroso. Somos um restaurante de{" "}
          <strong>comida saudável em João Pessoa (PB)</strong> focado em levar
          refeições frescas, balanceadas e preparadas com ingredientes
          selecionados direto até você.
        </p>
        <p>
          Com <strong>delivery de comida saudável em João Pessoa</strong>, nosso
          compromisso é unir saúde, conveniência e sabor para transformar a sua
          rotina em uma experiência leve e nutritiva, seja no trabalho ou em
          casa.
        </p>
      </div>
    </section>
  );
}