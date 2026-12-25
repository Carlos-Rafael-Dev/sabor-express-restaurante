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

  if (!state?.nome || !state?.telefone) {
    return <Navigate to="/login" replace />;
  }

  const { nome, telefone } = state;

  function handleValidarSenha(e: React.FormEvent) {
    e.preventDefault();

    if (!senha.trim()) {
      setErro("Digite a senha administrativa para continuar.");
      return;
    }

    if (senha !== ADMIN_CONFIG.SENHA) {
      setErro("Senha administrativa incorreta.");
      return;
    }

    setErro("");
    login(nome, telefone, TipoUsuario.ADMIN);
    navigate("/admin/pedidos", { replace: true });
  }

  return (
    <section className="admin-senha-page">
      <form
        className="admin-senha-card"
        onSubmit={handleValidarSenha}
        noValidate
      >
        <header className="admin-senha-header">
          <h1>🔐 Acesso Administrativo</h1>
          <p>Digite a senha para acessar o painel de gestão.</p>
        </header>

        <div className="admin-senha-campos">
          <input
            type="password"
            className="admin-senha-input"
            placeholder="Senha do administrador"
            value={senha}
            onChange={(e) => {
              setSenha(e.target.value);
              setErro("");
            }}
            autoComplete="current-password"
          />
        </div>

        {erro && <p className="admin-senha-erro">{erro}</p>}

        <div className="admin-senha-acoes">
          <Button type="submit" className="admin-senha-submit">
            Entrar no Painel
          </Button>

          <button
            type="button"
            className="admin-senha-voltar"
            onClick={() => navigate("/login", { replace: true })}
          >
            ← voltar
          </button>
        </div>
      </form>
    </section>
  );
}