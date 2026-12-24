import { Pedido } from "../../domain/entities/Pedido";
import Button from "../../components/Button";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useUsuario } from "../../hooks/useUsuario";
import Header from "../../components/Header";
import Card from "../../components/Card";
import { usePedido } from "../../hooks/usePedido";
import { useEffect } from "react";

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

            {pedidosAtivos.map((pedido) => (
              <div key={pedido.getId()} className="pedido-atual">
                <div className="historico-header">
                  <div>
                    <strong>Pedido #{pedido.getId().slice(0, 8)}</strong>
                    <div className="pedido-data">
                      {pedido.getDataInicialFormatada()}
                      {pedido.getHorarioInicial()}
                    </div>
                  </div>

                  <span
                    className={`pedido-status status-${pedido.getStatus()}`}
                  >
                    {pedido.getStatusLabel()}
                  </span>
                </div>

                <div className="historico-resumo">
                  {pedido.getResumoPedido().map((item, i) => (
                    <p key={i}>
                      <strong>{item.nome}</strong>
                      {item.observacao && <span> - {item.observacao}</span>}
                    </p>
                  ))}
                </div>

                <strong>Total: R$ {pedido.calcularTotal().toFixed(2)}</strong>
              </div>
            ))}
          </Card>
        )}

        {/* HISTÓRICO */}
        <Card>
          <h3>Histórico de pedidos</h3>

          {pedidoFinalizados.length === 0 ? (
            <p>Ainda não há pedidos concluídos.</p>
          ) : (
            <ul className="historico-lista">
              {pedidoFinalizados.map((pedido) => (
                <li key={pedido.getId()} className="historico-item">
                  <div className="historico-header">
                    <div>
                      <strong>Pedido #{pedido.getId().slice(0, 8)}</strong>
                      <div className="pedido-data">
                        <div>{pedido.getDataInicialFormatada()}</div>
                        <div>
                          <span>{pedido.getHorarioInicial()}</span>{" "}
                          <span>{pedido.getHorarioFinal()}</span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`pedido-status status-${pedido.getStatus()}`}
                    >
                      {pedido.getStatusLabel()}
                    </span>
                  </div>

                  <div className="historico-resumo">
                    {pedido.getResumoPedido().map((item, i) => (
                      <p key={i}>
                        <strong>{item.nome}</strong>
                        {item.observacao && <span> - {item.observacao}</span>}
                      </p>
                    ))}
                  </div>

                  <strong>Total: R$ {pedido.calcularTotal().toFixed(2)}</strong>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* AÇÕES */}
        <div className="usuario-acoes">
          <NavLink to="/">
            <Button variant="secondary">Voltar ao cardápio</Button>
          </NavLink>

          <NavLink to="/">
            <Button onClick={logout}>Sair</Button>
          </NavLink>
        </div>
      </section>
    </>
  );
}
