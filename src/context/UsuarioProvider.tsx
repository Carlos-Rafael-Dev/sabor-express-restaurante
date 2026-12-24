import { useState, useEffect } from "react";
import { UsuarioContext } from "./UsuarioContext";
import { Usuario } from "../domain/entities/Usuario";
import { Endereco } from "../domain/valueObjects/Endereco";
import { Pedido, type PedidoDTO } from "../domain/entities/Pedido";
import type { TipoUsuario } from "../domain/enums/TipoUsuario";
import type { StatusPedido } from "../domain/enums/StatusPedido";
import { PedidoService } from "../services/PedidoService";

type Props = {
  children: React.ReactNode;
};

type UsuarioStorage = {
  nome: string;
  telefone: string;
  tipo: TipoUsuario;
  endereco?: {
    rua: string;
    numero: string;
    bairro: string;
    complemento?: string;
  };
};

export function UsuarioProvider({ children }: Props) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [historicoPedidos, setHistoricoPedidos] = useState<PedidoDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const isAutenticado = !!usuario;

  function login(nome: string, telefone: string, tipo: TipoUsuario) {
    const novoUsuario = new Usuario(nome, telefone, tipo);
    setUsuario(novoUsuario);

    const storage: UsuarioStorage = { nome, telefone, tipo };
    localStorage.setItem("usuario", JSON.stringify(storage));
  }

  function definirEndereco(endereco: Endereco) {
    if (!usuario) return;

    const novoUsuario = new Usuario(
      usuario.getNome(),
      usuario.getTelefone(),
      usuario.getTipo(),
      endereco
    );

    setUsuario(novoUsuario);

    const storage: UsuarioStorage = {
      nome: novoUsuario.getNome(),
      telefone: novoUsuario.getTelefone(),
      tipo: novoUsuario.getTipo(),
      endereco: {
        rua: endereco.getRua(),
        numero: endereco.getNumero(),
        bairro: endereco.getBairro(),
        complemento: endereco.getComplemento(),
      },
    };

    localStorage.setItem("usuario", JSON.stringify(storage));
  }

  function adicionarPedido(pedidoDTO: PedidoDTO) {
    if (!usuario) return;

    const pedido = Pedido.fromJSON(pedidoDTO);

    const pedidoProcessado = PedidoService.criarPedido(pedido, usuario);

    const novosPedidos = [...historicoPedidos, pedidoProcessado.toJSON()];
    setHistoricoPedidos(novosPedidos);
    localStorage.setItem("historicoPedidos", JSON.stringify(novosPedidos));
  }

  function atualizarStatusPedido(id: string, novoStatus: StatusPedido) {
    if (!usuario) return;

    const pedidoAtualizados = historicoPedidos.map((pedidoDTO) => {
      if (pedidoDTO.id !== id) return pedidoDTO;

      const pedido = Pedido.fromJSON(pedidoDTO);

      const pedidoAtualizado = PedidoService.atualizarStatus(
        pedido,
        novoStatus,
        usuario
      );

      return pedidoAtualizado.toJSON()
    })

    setHistoricoPedidos(pedidoAtualizados);
    localStorage.setItem("historicoPedidos", JSON.stringify(pedidoAtualizados));
  }

  function logout() {
    setUsuario(null);
    //setHistoricoPedidos([]);
    localStorage.removeItem("usuario");
    //localStorage.removeItem("historicoPedidos");
  }

  useEffect(() => {
    const usuarioSalvo = localStorage.getItem("usuario");
    const pedidosSalvos = localStorage.getItem("historicoPedidos");

    if (usuarioSalvo) {
      try {
        const parsed: UsuarioStorage = JSON.parse(usuarioSalvo);

        const endereco = parsed.endereco
          ? new Endereco(
              parsed.endereco.rua,
              parsed.endereco.numero,
              parsed.endereco.bairro,
              parsed.endereco.complemento ?? ""
            )
          : undefined;

        const usuarioRestaurado = new Usuario(
          parsed.nome,
          parsed.telefone,
          parsed.tipo,
          endereco
        );

        setUsuario(usuarioRestaurado);
      } catch (error) {
        console.error("Erro ao restaurar usuário", error);
        localStorage.removeItem("usuario");
      }
    }

    if (pedidosSalvos) {
      try {
      setHistoricoPedidos(JSON.parse(pedidosSalvos));
    } catch {
      localStorage.removeItem("historicoPedidos")
    }
  }

    setIsLoading(false);
  }, []);

  return (
    <UsuarioContext.Provider
      value={{
        usuario,
        historicoPedidos,
        isAutenticado,
        isLoading,
        login,
        definirEndereco,
        adicionarPedido,
        atualizarStatusPedido,
        logout,
      }}
    >
      {children}
    </UsuarioContext.Provider>
  );
}

// Persistencia simples
// Preparado para backend no futuro
