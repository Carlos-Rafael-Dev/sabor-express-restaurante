import { useState } from "react";
import { Endereco } from "../../domain/valueObjects/Endereco";
import { useUsuario } from "../../hooks/useUsuario";
import Button from "../../components/Button";
import { useLocation, useNavigate } from "react-router-dom";

export default function EnderecoPage() {
  const { usuario, definirEndereco } = useUsuario();
  const navigate = useNavigate();
  const location = useLocation();
 

  if (!usuario) {
    return <p>Você precisa estar logado para cadastrar um endereço.</p>;
  }

  const enderecoAtual = usuario?.getEndereco();

  const [rua, setRua] = useState(enderecoAtual?.getRua() ?? "");
  const [numero, setNumero] = useState(enderecoAtual?.getNumero() ?? "");
  const [bairro, setBairro] = useState(enderecoAtual?.getBairro() ?? "");
  const [complemento, setComplemento] = useState(
    enderecoAtual?.getComplemento() ?? ""
  );
  const [erro, setErro] = useState("");

  const modo = location.state?.modo ?? "edicao";

  function validarCampos(): boolean {
    if (!rua.trim() || !numero.trim() || !bairro.trim()) {
      setErro("Preencha rua, número e bairro para continuar.");
      return false;
    }
    setErro("");
    return true;
  }

  function salvar() {
    if (!validarCampos()) return;

    const novoEndereco = new Endereco(
      rua.trim(),
      numero.trim(),
      bairro.trim(),
      complemento.trim()
    );

    definirEndereco(novoEndereco);

    if (modo === "cadastro") {
      setTimeout (() => {navigate("/checkout", { replace: true });
    }, 0);
      return;
    }

    navigate(-1);
  }

  return (
    <section>
      <h2>Endereço de entrega</h2>

      <input
        placeholder="Rua"
        value={rua}
        onChange={(e) => setRua(e.target.value)}
      />
      <input
        placeholder="Número"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
      />
      <input
        placeholder="Bairro"
        value={bairro}
        onChange={(e) => setBairro(e.target.value)}
      />
      <input
        placeholder="Complemento"
        value={complemento}
        onChange={(e) => setComplemento(e.target.value)}
      />

      {erro && <p className="erro-texto">{erro}</p>}

      <div className="acoes-endereco">
        <Button variant="secondary" onClick={() => navigate(-1)}>
          Voltar
        </Button>

        <Button onClick={salvar}>
          {modo === "cadastro" ? "Salvar e continuar" : "Salvar endereço"}
        </Button>
      </div>
    </section>
  );
}
