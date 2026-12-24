import { createContext } from "react";
import type { Usuario } from "../domain/entities/Usuario";
import { Endereco } from "../domain/valueObjects/Endereco";
import type { PedidoDTO } from "../domain/entities/Pedido";
import type { TipoUsuario } from "../domain/enums/TipoUsuario";
import type { StatusPedido } from "../domain/enums/StatusPedido";

export type UsuarioContextType = {
  usuario: Usuario | null;
  historicoPedidos: PedidoDTO[];
  login: (nome: string, telefone: string, tipo: TipoUsuario) => void;
  definirEndereco: (endereco: Endereco) => void;
  adicionarPedido: (pedido: PedidoDTO) => void;
  atualizarStatusPedido: (id: string, status: StatusPedido) => void;
  isAutenticado: boolean;
  isLoading: boolean;
  logout: () => void;
};

export const UsuarioContext = createContext<UsuarioContextType>(
  {} as UsuarioContextType
);
