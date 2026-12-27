import { useCallback, useEffect, useRef, useState } from "react";
import { PedidoContext } from "./PedidoContext";
import { Pedido } from "../domain/entities/Pedido";
import { Prato } from "../domain/entities/Prato";
import { ItemPedido } from "../domain/entities/ItemPedido";
import { WhatsAppService } from "../services/WhatsAppService";
import { useUsuario } from "../hooks/useUsuario";
import { useNavigate } from "react-router-dom";
import { useToast } from "../hooks/useToast";

type Props = {
  children: React.ReactNode;
};

type ResultadoAdicao = "ADICIONADO" | "ATUALIZADO";

export function PedidoProvider({ children }: Props) {
  const navigate = useNavigate();
  const { usuario, adicionarPedido } = useUsuario();
  const { showToast } = useToast();

  const [pedido, setPedido] = useState<Pedido | null>(() => {
    const salvo = localStorage.getItem("pedido");

    if (salvo && salvo !== "undefined") {
      try {
        return Pedido.fromJSON(JSON.parse(salvo));
      } catch {
        return null;
      }
    }

    return null;
  });

  // Guarda o último id/chave de usuário sincronizado para não re-disparar efeito à toa
  const usuarioSincronizadoRef = useRef<string | null>(null);

  const TELEFONE_RESTAURANTE = "5583987929627";

  const notificarAdicao = useCallback(
    (tipo: ResultadoAdicao | "PERSONALIZADO", nomePrato: string) => {
      if (tipo === "ATUALIZADO") {
        showToast("Atualizado no carrinho");
        return;
      }
      if (tipo === "ADICIONADO") {
        showToast(`${nomePrato} adicionado ao carrinho`);
        return;
      }
      showToast(`${nomePrato} personalizado adicionado ao carrinho`);
    },
    [showToast]
  );

  function adicionarOuIncrementar(prato: Prato) {
    const nome = usuario?.getNome() ?? "Cliente";
    const telefone = usuario?.getTelefone() ?? "";
    let resultado: ResultadoAdicao = "ADICIONADO";

    setPedido((prev) => {
      const base = prev ?? new Pedido(nome, telefone);
      const novoPedido = Pedido.fromJSON(base.toJSON());

      const item = new ItemPedido(prato, prato);
      resultado = novoPedido.adicionarOuIncrementar(item);

      return novoPedido;
    });

    notificarAdicao(resultado, prato.nome);
  }

  function adicionarItem(item: ItemPedido) {
    const nome = usuario?.getNome() ?? "Cliente";
    const telefone = usuario?.getTelefone() ?? "";

    setPedido((prev) => {
      const base = prev ?? new Pedido(nome, telefone);
      const novoPedido = Pedido.fromJSON(base.toJSON());

      novoPedido.adicionarItem(item);
      return novoPedido;
    });

    notificarAdicao("PERSONALIZADO", item.personalizado.nome);
  }

  function removerPrato(index: number) {
    setPedido((prev) => {
      if (!prev) return prev;
      const novoPedido = Pedido.fromJSON(prev.toJSON());
      novoPedido.removerItem(index);
      return novoPedido;
    });
  }

  function aumentarQuantidade(index: number) {
    setPedido((prev) => {
      if (!prev) return prev;
      const novoPedido = Pedido.fromJSON(prev.toJSON());
      novoPedido.aumentarQuantidadeItem(index);
      return novoPedido;
    });
  }

  function diminuirQuantidade(index: number) {
    setPedido((prev) => {
      if (!prev) return prev;
      const novoPedido = Pedido.fromJSON(prev.toJSON());
      novoPedido.diminuirQuantidadeItem(index);
      return novoPedido;
    });
  }

  function pratoJaNoCarrinho(prato: Prato): boolean {
    if (!pedido) return false;
    return pedido.pratoJaNoCarrinho(prato) >= 0;
  }

  function quantidadeNoCarrinho(prato: Prato): number {
    if (!pedido) return 0;
    return pedido.getQuantidadePorPrato(prato);
  }

  function finalizarPedido() {
    if (!pedido) {
      showToast("Seu carrinho está vazio");
      return;
    }

    if (!usuario) {
      navigate("/login");
      return;
    }

    const endereco = usuario.getEndereco();

    if (!endereco || !endereco.isValido()) {
      navigate("/endereco", { state: { modo: "cadastro" } });
      return;
    }

    pedido.confirmarPedido();
    adicionarPedido(pedido.toJSON());

    const mensagem = WhatsAppService.gerarMensagem(pedido, usuario);
    const link = WhatsAppService.gerarLink(TELEFONE_RESTAURANTE, mensagem);

    navigate("/usuario", { state: { pedidoFinalizado: true } });

    window.open(link, "_blank");
  }

  const limparPedido = useCallback(() => {
    setPedido(null);
  }, []);

  // Persistência no localStorage (efeito legítimo com sistema externo)
  useEffect(() => {
    if (!pedido || pedido.getItens().length === 0) {
      localStorage.removeItem("pedido");
      return;
    }

    localStorage.setItem("pedido", JSON.stringify(pedido.toJSON()));
  }, [pedido]);

  // Atualiza dados do cliente no rascunho quando o usuário muda
  useEffect(() => {
    if (!usuario) {
      usuarioSincronizadoRef.current = null;
      return;
    }

    const chaveUsuario = `${usuario.getNome()}|${usuario.getTelefone()}`;
    if (usuarioSincronizadoRef.current === chaveUsuario) return;
    usuarioSincronizadoRef.current = chaveUsuario;

    const timer = window.setTimeout(() => {
      setPedido((prev) => {
        if (!prev) return prev;
        const novoPedido = Pedido.fromJSON(prev.toJSON());
        novoPedido.setNome(usuario.getNome());
        novoPedido.setTelefone(usuario.getTelefone());
        return novoPedido;
      });
    }, 0);

    return () => window.clearTimeout(timer);
  }, [usuario]);

  return (
    <PedidoContext.Provider
      value={{
        pedido,
        adicionarOuIncrementar,
        pratoJaNoCarrinho,
        quantidadeNoCarrinho,
        adicionarItem,
        removerPrato,
        finalizarPedido,
        limparPedido,
        aumentarQuantidade,
        diminuirQuantidade,
        total: pedido ? pedido.calcularTotal() : 0,
      }}
    >
      {children}
    </PedidoContext.Provider>
  );
}