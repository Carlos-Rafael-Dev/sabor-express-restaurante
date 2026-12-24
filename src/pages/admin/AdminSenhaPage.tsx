import { useState } from "react";
import { useUsuario } from "../../hooks/useUsuario";
import Button from "../../components/Button";
import { useNavigate, useLocation, Navigate } from "react-router-dom";
import { TipoUsuario } from "../../domain/enums/TipoUsuario";
import { ADMIN_CONFIG } from "../../config/admin";

type LocationState = {
  nome: string;
  telefone: string;
};

export default function AdminSenhaPage() {
  const { login } = useUsuario();
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as LocationState | undefined;

  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  // 🚨 Proteção: se entrou direto na rota sem passar pelo login
  if (!state?.nome || !state?.telefone) {
    return <Navigate to="/login" replace />;
  }

  const { nome, telefone } = state;

  function handleValidarSenha() {
    if (senha !== ADMIN_CONFIG.SENHA) {
      setErro("Senha administrativa incorreta.");
      return;
    }

    // Login como ADMIN
    login(nome, telefone, TipoUsuario.ADMIN);

    // Redireciona para painel admin
    navigate("/admin/pedidos", { replace: true });
  }

  return (
    <section className="admin-senha-page">
      <h2>🔐 Acesso Administrativo</h2>
      <p>Digite a senha para acessar o painel de gestão.</p>

      <input
        type="password"
        placeholder="Senha do administrador"
        value={senha}
        onChange={(e) => {
          setSenha(e.target.value);
          setErro("");
        }}
      />

      {erro && (
        <p style={{ color: "red", marginTop: 8 }}>
          {erro}
        </p>
      )}

      <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
        <Button onClick={handleValidarSenha}>
          Entrar no Painel
        </Button>

        <Button
          variant="secondary"
          onClick={() => navigate("/login", { replace: true })}
        >
          Voltar
        </Button>
      </div>
    </section>
  );
}
