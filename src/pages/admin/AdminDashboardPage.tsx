import { useEffect, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import { useUsuario } from "../../hooks/useUsuario";
import { Pedido } from "../../domain/entities/Pedido";
import { TipoUsuario } from "../../domain/enums/TipoUsuario";
import AdminSidebar from "../../components/AdminSidebar";
import AdminPedidoCard from "../../components/AdminPedidoCard";

type Barra = { rotulo: string; valor: number };

// DADOS DE EXEMPLO: trocar pelos valores reais
const EXEMPLO = {
  faturamentoHoje: 1284.5,
  ticketMedio: 42.8,
  tempoPreparo: 24,
  vendas: Array.from({ length: 30 }, (_, i) => 600 + ((i * 373) % 900)),
  maisVendidos: [
    { rotulo: "Salada Caesar", valor: 48 },
    { rotulo: "Bowl de frango", valor: 39 },
    { rotulo: "Wrap integral", valor: 27 },
    { rotulo: "Suco verde", valor: 19 },
  ],
};

const moeda = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function Exemplo() {
  return <span className="dash-exemplo">exemplo</span>;
}

function Colunas({ dados, formatar }: { dados: Barra[]; formatar: (v: number) => string }) {
  const maximo = Math.max(1, ...dados.map((d) => d.valor));
  const pular = Math.ceil(dados.length / 8);

  return (
    <div className="dash-colunas">
      {dados.map((d, i) => (
        <div key={i} className="dash-coluna" title={`${d.rotulo}: ${formatar(d.valor)}`}>
          <div className="dash-coluna__area">
            <div
              className="dash-coluna__barra"
              style={{ height: `${(d.valor / maximo) * 100}%` }}
            />
          </div>
          <span>{i % pular === 0 ? d.rotulo : ""}</span>
        </div>
      ))}
    </div>
  );
}

export default function AdminDashboardPage() {
  const { historicoPedidos, usuario, logout, isLoading } = useUsuario();
  const [periodo, setPeriodo] = useState<7 | 30>(7);
  const [menuAberto, setMenuAberto] = useState(false);
  const avatarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function fechar(e: MouseEvent) {
      if (!avatarRef.current?.contains(e.target as Node)) setMenuAberto(false);
    }
    document.addEventListener("mousedown", fechar);
    return () => document.removeEventListener("mousedown", fechar);
  }, []);

  if (isLoading) return null;

  if (!usuario || usuario.getTipo() !== TipoUsuario.ADMIN) {
    return <Navigate to="/" replace />;
  }

  const pedidos = historicoPedidos
    .map(Pedido.fromJSON)
    .sort((a, b) => b.getDataInicial().getTime() - a.getDataInicial().getTime());

  const hoje = new Date().toDateString();
  const pedidosHoje = pedidos.filter(
    (p) => p.getDataInicial().toDateString() === hoje && p.getStatus() !== "CANCELADO"
  );
  const emAndamento = pedidos.filter((p) =>
    ["ABERTO", "PREPARANDO", "EM_ROTA"].includes(p.getStatus())
  );

  const porHorario: Barra[] = Array.from({ length: 24 }, (_, hora) => ({
    rotulo: `${hora}h`,
    valor: pedidosHoje.filter((p) => p.getDataInicial().getHours() === hora).length,
  }));

  const vendas: Barra[] = EXEMPLO.vendas.slice(-periodo).map((valor, i) => {
    const data = new Date();
    data.setDate(data.getDate() - (periodo - 1 - i));
    return {
      rotulo: data.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }),
      valor,
    };
  });

  const topo = Math.max(...EXEMPLO.maisVendidos.map((i) => i.valor));
  const iniciais =
    usuario.getNome()?.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("") || "AD";

  const indicadores = [
    { titulo: "Faturamento hoje", valor: moeda(EXEMPLO.faturamentoHoje), exemplo: true },
    { titulo: "Total de pedidos hoje", valor: String(pedidosHoje.length), exemplo: false },
    { titulo: "Ticket médio", valor: moeda(EXEMPLO.ticketMedio), exemplo: true },
    { titulo: "Tempo de preparo", valor: `${EXEMPLO.tempoPreparo} min`, exemplo: true },
  ];

  return (
    <div className="admin-shell">
      <AdminSidebar />

      <div className="admin-main">
        <header className="admin-topbar">
          <h1 className="admin-topbar__titulo">DASHBOARD</h1>

          <div className="admin-topbar__acoes">
            <div className="admin-avatar-wrap" ref={avatarRef}>
              <button
                type="button"
                className="admin-avatar"
                onClick={() => setMenuAberto((v) => !v)}
                aria-label="Menu do administrador"
                aria-expanded={menuAberto}
              >
                {iniciais}
              </button>

              {menuAberto && (
                <div className="admin-avatar-menu" role="menu">
                  <span className="admin-avatar-nome">{usuario.getNome()}</span>
                  <button type="button" role="menuitem" onClick={logout}>
                    Sair
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="dash">
          <section className="dash-indicadores">
            {indicadores.map((item) => (
              <article key={item.titulo} className="dash-card">
                <h2>
                  {item.titulo} {item.exemplo && <Exemplo />}
                </h2>
                <strong className="dash-valor">{item.valor}</strong>
              </article>
            ))}
          </section>

          <div className="dash-grid">
            <div className="dash-graficos">
              <section className="dash-card">
                <div className="dash-card__topo">
                  <h2>
                    Vendas por dia <Exemplo />
                  </h2>
                  <div className="dash-periodo">
                    {([7, 30] as const).map((dias) => (
                      <button
                        key={dias}
                        type="button"
                        aria-pressed={periodo === dias}
                        onClick={() => setPeriodo(dias)}
                      >
                        {dias} dias
                      </button>
                    ))}
                  </div>
                </div>
                <Colunas dados={vendas} formatar={moeda} />
              </section>

              <section className="dash-card">
                <h2>Pedidos por horário (hoje)</h2>
                <Colunas dados={porHorario} formatar={(v) => `${v} pedido(s)`} />
              </section>

              <section className="dash-card">
                <h2>
                  Mais vendidos (itens) <Exemplo />
                </h2>
                <ul className="dash-ranking">
                  {EXEMPLO.maisVendidos.map((item) => (
                    <li key={item.rotulo}>
                      <span>{item.rotulo}</span>
                      <div>
                        <div style={{ width: `${(item.valor / topo) * 100}%` }} />
                      </div>
                      <strong>{item.valor}</strong>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="dash-card dash-tempo-real">
              <h2>Pedidos em tempo real</h2>
              <div className="dash-tempo-real__lista">
                {emAndamento.length === 0 ? (
                  <p className="admin-vazio">Nenhum pedido em andamento.</p>
                ) : (
                  emAndamento.map((pedido, index) => (
                    <AdminPedidoCard key={pedido.getId()} pedido={pedido} index={index} />
                  ))
                )}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}