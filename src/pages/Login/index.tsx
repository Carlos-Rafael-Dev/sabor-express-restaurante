import { useState } from "react";
import { useUsuario } from "../../hooks/useUsuario";
import Button from "../../components/Button";
import { useNavigate, useLocation } from "react-router-dom";
import { TipoUsuario } from "../../domain/enums/TipoUsuario";
import { ADMIN_CONFIG } from "../../config/admin";

export default function Login() {
  const { login, usuario } = useUsuario();
  const navigate = useNavigate();
  const location = useLocation();

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [erro, setErro] = useState("");

  const isAdmin =
    nome.trim().toLocaleUpperCase() === ADMIN_CONFIG.NOME &&
    telefone === ADMIN_CONFIG.TELEFONE;

  const from = location.state?.from?.pathname ?? "/checkout";

  function handleContinuar(e: React.FormEvent) {
    e.preventDefault();

    if (!nome.trim() || !telefone.trim()) {
      setErro("Preencha seu nome e telefone para continuar.");
      return;
    }

    setErro("");

    if (isAdmin) {
      navigate("/admin/senha", {
        state: { nome, telefone },
        replace: true,
      });
      return;
    }

    login(nome.trim(), telefone.trim(), TipoUsuario.CLIENTE);

    const endereco = usuario?.getEndereco();

    if (!endereco) {
      navigate("/endereco", {
        replace: true,
        state: { modo: "cadastro" },
      });
      return;
    }

    navigate(from, { replace: true });
  }

  return (
    <section className="login-page">
      <form className="login-card" onSubmit={handleContinuar} noValidate>
        <header className="login-header">
          <h1>Identifique-se</h1>
          <p>Assim agilizamos seu pedido 😉</p>
        </header>

        <div className="login-campos">
          <input
            type="text"
            className="login-input"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            autoComplete="name"
          />

          <input
            type="tel"
            className="login-input"
            placeholder="Telefone (WhatsApp)"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            autoComplete="tel"
          />
        </div>

        {erro && <p className="login-erro">{erro}</p>}

        <div className="login-acoes">
          <Button type="submit" className="login-submit">
            Continuar
          </Button>

          <button
            type="button"
            className="login-voltar"
            onClick={() => navigate(-1)}
          >
            ← voltar
          </button>
        </div>
      </form>
    </section>
  );
}