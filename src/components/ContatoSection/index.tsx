function verificarSeEstaAberto(): boolean {
  const agora = new Date();
  const diaSemana = agora.getDay(); // 0 = domingo, 1 = segunda, ..., 6 = sábado
  const hora = agora.getHours();

  const diaUtilOuSabado = diaSemana >= 1 && diaSemana <= 6;
  const dentroDoHorario = hora >= 10 && hora < 21;

  return diaUtilOuSabado && dentroDoHorario;
}

export default function ContatoSection() {
  const estaAberto = verificarSeEstaAberto();
  const mensagemWhatsApp = encodeURIComponent(
    "Olá! Gostaria de fazer um pedido no Sabor Express em João Pessoa."
  );

  return (
    <section
      id="contato"
      className="contato-section"
      aria-labelledby="contato-titulo"
    >
      <div className="contato-info">
        <h2 id="contato-titulo">
          Estamos prontos pra ajudar você a ter um dia{" "}
          <span className="texto-destaque-laranja">leve</span>
        </h2>

        <ul className="contato-lista">
          <li>
            <span className="contato-icon" aria-hidden="true">
              📍
            </span>
            <address style={{ fontStyle: "normal" }}>
              <strong>Endereço:</strong> Av. Esperança, 732 - Manaíra, João
              Pessoa, PB
            </address>
          </li>
          <li>
            <span className="contato-icon" aria-hidden="true">
              🕒
            </span>
            <span>
              <strong>Horário de funcionamento:</strong> Segunda a sábado, das
              10h às 21h
            </span>
          </li>
          <li className={estaAberto ? "status-aberto" : "status-fechado"}>
            <span className="contato-icon" aria-hidden="true">
              {estaAberto ? "✅" : "🔴"}
            </span>
            <span>
              {estaAberto
                ? "Aberto agora!"
                : "Fechado agora"}
            </span>
          </li>
        </ul>

        <a
          href={`https://wa.me/5583999999999?text=${mensagemWhatsApp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
          aria-label="Falar com o Sabor Express João Pessoa no WhatsApp"
        >
          <svg
            viewBox="0 0 24 24"
            width="32"
            height="32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.13 7.4C8.96 7.4 8.69 7.46 8.46 7.71C8.23 7.96 7.59 8.56 7.59 9.78C7.59 11 8.48 12.18 8.6 12.34C8.73 12.5 10.32 14.96 12.78 15.92C14.84 16.73 15.26 16.57 15.7 16.53C16.15 16.49 17.13 15.95 17.34 15.37C17.54 14.8 17.54 14.31 17.48 14.21C17.42 14.11 17.25 14.05 17 13.92C16.76 13.8 15.54 13.2 15.32 13.12C15.1 13.04 14.93 13 14.77 13.24C14.61 13.49 14.14 14.05 14 14.21C13.85 14.38 13.71 14.4 13.47 14.28C13.22 14.16 12.44 13.9 11.5 13.07C10.77 12.42 10.28 11.62 10.14 11.37C10 11.13 10.12 11 10.25 10.87C10.36 10.76 10.5 10.58 10.62 10.44C10.75 10.3 10.79 10.2 10.87 10.03C10.95 9.87 10.91 9.72 10.85 9.6C10.79 9.48 10.3 8.27 10.1 7.78C9.9 7.31 9.7 7.38 9.55 7.37C9.41 7.37 9.25 7.4 9.13 7.4Z" />
          </svg>
        </a>
      </div>

      <div className="contato-mapa">
        <iframe
          title="Mapa da localização do restaurante Sabor Express na Av. Esperança, 732, João Pessoa - PB"
          src="https://www.google.com/maps?q=Av.+Esperan%C3%A7a,+732,+Jo%C3%A3o+Pessoa,+PB&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}