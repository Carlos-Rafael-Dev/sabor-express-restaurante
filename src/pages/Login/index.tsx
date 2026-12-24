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

  const isAdmin =
    nome.trim().toLocaleUpperCase() === ADMIN_CONFIG.NOME && telefone === ADMIN_CONFIG.TELEFONE;

  const from = location.state?.from?.pathname ?? "/checkout";

  function handleContinuar() {
    if (!nome || !telefone) return;

    console.log("Detectando admin:", isAdmin);

    if (isAdmin) {
        navigate("/admin/senha", {
            state: { nome, telefone },
            replace: true,
        });
        return;
    }

    login(nome, telefone, TipoUsuario.CLIENTE);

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
    <section>
      <h2>Identifique-se</h2>
      <p>Assim agilizamos seu pedido 😉</p>

      <input
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        placeholder="Telefone (WhatsApp)"
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
      />

      <Button onClick={handleContinuar}>Continuar</Button>
    </section>
  );
}
