import { Pedido } from "../../domain/entities/Pedido";
import Button from "../../components/Button";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useUsuario } from "../../hooks/useUsuario";
import Header from "../../components/Header";
import Card from "../../components/Card";
import { usePedido } from "../../hooks/usePedido";
import { useEffect } from "react";
import { PedidoCard } from "../../components/PedidoCard";

export default function UsuarioPage() {
  const { usuario, logout, historicoPedidos } = useUsuario();
  const location = useLocation();
  const navigate = useNavigate();
  const { limparPedido } = usePedido();
  const pedidoFinalizado = location.state?.pedidoFinalizado;

  useEffect(() => {
    if (!pedidoFinalizado) return;

    limparPedido();
    navigate("/usuario", { replace: true, state: {} });
  }, [pedidoFinalizado, limparPedido, navigate]);

  if (!usuario) {
    return <p>Você precisa estar logado para acessar essa página.</p>;
  }

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  const endereco = usuario.getEndereco();

  // Ordena o historico de pedidos para a data mais atual
  const pedidosOrdenados = [...historicoPedidos]
    .map(Pedido.fromJSON)
    .sort((a, b) => b.getDataInicial().getTime() - a.getDataInicial().getTime());

  // Separa pedidos ativos
  const pedidosAtivos = pedidosOrdenados.filter((pedido) =>
    ["ABERTO", "PREPARANDO", "EM_ROTA"].includes(pedido.getStatus())
  );

  // Separa pedidos finalizados
  const pedidoFinalizados = pedidosOrdenados.filter((pedido) =>
    ["FINALIZADO", "CANCELADO"].includes(pedido.getStatus())
  );

  return (
    <>
      <Header />

      <section className="usuario-page">
        <h2>Olá, {usuario.getNome()} 👋</h2>
        <p>Esse é o seu espaço no Sabor Express.</p>

        {/* PERFIL */}
        <Card>
          <h3>Seus dados</h3>
          <p>
            <strong>Telefone:</strong> {usuario.getTelefone()}
          </p>
        </Card>

        {/* ENDEREÇO */}
        <Card>
          <h3>Endereço de entrega</h3>
          {endereco ? (
            <p>{endereco.formatar()}</p>
          ) : (
            <p>Você ainda não cadastrou um endereço.</p>
          )}

          <NavLink to="/endereco" state={{ modo: "edicao" }}>
            <Button variant="secondary">Editar endereço</Button>
          </NavLink>
        </Card>

      {/* PEDIDO ATUAL */}
      {pedidosAtivos.length > 0 && (
          <Card>
            <h3>Pedido em andamento</h3>
            <div className="pedidos-stack">
              {pedidosAtivos.map((pedido) => (
                <PedidoCard key={pedido.getId()} pedido={pedido} variante="ativo" />
              ))}
            </div>
          </Card>
        )}

        {/* HISTÓRICO */}
        <Card>
          <h3>Histórico de pedidos</h3>

          {pedidoFinalizados.length === 0 ? (
            <p className="usuario-vazio">Ainda não há pedidos concluídos.</p>
          ) : (
            <div className="pedidos-stack">
              {pedidoFinalizados.map((pedido) => (
                <PedidoCard
                  key={pedido.getId()}
                  pedido={pedido}
                  variante="historico"
                />
              ))}
            </div>
          )}
        </Card>

        {/* AÇÕES */}
        <div className="usuario-acoes">
          <NavLink to="/" className="usuario-link-btn usuario-link-btn--secondary">
            Voltar ao cardápio
          </NavLink>

          <Button
            type="button"
            className="usuario-btn-sair"
            onClick={handleLogout}
          >
            Sair
          </Button>
        </div>
      </section>
    </>
  );
}
