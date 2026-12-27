import { useState } from "react";
import { Endereco } from "../../domain/valueObjects/Endereco";
import { useUsuario } from "../../hooks/useUsuario";
import Button from "../../components/Button";
import { useLocation, useNavigate } from "react-router-dom";

type EnderecoLocationState = {
  modo?: "cadastro" | "edicao";
};

export default function EnderecoPage() {
  const { usuario, definirEndereco } = useUsuario();
  const navigate = useNavigate();
  const location = useLocation();

  const enderecoAtual = usuario?.getEndereco();

  const [rua, setRua] = useState(enderecoAtual?.getRua() ?? "");
  const [numero, setNumero] = useState(enderecoAtual?.getNumero() ?? "");
  const [bairro, setBairro] = useState(enderecoAtual?.getBairro() ?? "");
  const [complemento, setComplemento] = useState(
    enderecoAtual?.getComplemento() ?? ""
  );
  const [erro, setErro] = useState("");

  if (!usuario) {
    return (
      <section className="endereco-page">
        <div className="endereco-card">
          <p className="endereco-aviso">
            Você precisa estar logado para cadastrar um endereço.
          </p>
        </div>
      </section>
    );
  }

  const state = location.state as EnderecoLocationState | null;
  const modo = state?.modo ?? "edicao";

  function validarCampos(): boolean {
    if (!rua.trim() || !numero.trim() || !bairro.trim()) {
      setErro("Preencha rua, número e bairro para continuar.");
      return false;
    }
    setErro("");
    return true;
  }

  function salvar(e: React.FormEvent) {
    e.preventDefault();
    if (!validarCampos()) return;

    const novoEndereco = new Endereco(
      rua.trim(),
      numero.trim(),
      bairro.trim(),
      complemento.trim()
    );

    definirEndereco(novoEndereco);

    if (modo === "cadastro") {
      setTimeout(() => {
        navigate("/checkout", { replace: true });
      }, 0);
      return;
    }

    navigate(-1);
  }

  return (
    <section className="endereco-page">
      <form className="endereco-card" onSubmit={salvar} noValidate>
        <header className="endereco-header">
          <h1>Estamos quase lá</h1>
          <p>Informe o endereço de entrega em João Pessoa-PB</p>
        </header>

        <div className="endereco-campos">
          <input
            type="text"
            className="endereco-input"
            placeholder="Rua"
            value={rua}
            onChange={(e) => setRua(e.target.value)}
          />

          <input
            type="text"
            className="endereco-input"
            placeholder="Número"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
          />

          <input
            type="text"
            className="endereco-input"
            placeholder="Complemento"
            value={complemento}
            onChange={(e) => setComplemento(e.target.value)}
          />

          <input
            type="text"
            className="endereco-input"
            placeholder="Bairro"
            value={bairro}
            onChange={(e) => setBairro(e.target.value)}
          />
        </div>

        {erro && <p className="endereco-erro">{erro}</p>}

        <div className="acoes-endereco">
          <Button type="submit" className="endereco-submit">
            {modo === "cadastro" ? "Continuar" : "Salvar endereço"}
          </Button>

          <button
            type="button"
            className="endereco-voltar"
            onClick={() => navigate(-1)}
          >
            ← voltar
          </button>
        </div>
      </form>
    </section>
  );
}