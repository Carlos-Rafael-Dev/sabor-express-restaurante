//Entidade e metodos Usuario
//Quem faz o pedido

import { Endereco } from "../valueObjects/Endereco";
import { TipoUsuario } from "../enums/TipoUsuario";

export type UsuarioDTO = {
  nome: string;
  telefone: string;
  tipo: TipoUsuario;
  endereco?: {
    rua: string;
    numero: string;
    bairro: string;
    complemento: string;
  };
};

export class Usuario {
  private nome: string;
  private telefone: string;
  private endereco?: Endereco;
  private tipo: TipoUsuario;

  constructor(
    nome: string,
    telefone: string,
    tipo: TipoUsuario = TipoUsuario.CLIENTE,
    endereco?: Endereco
  ) {
    this.nome = nome;
    this.telefone = telefone;
    this.tipo = tipo;
    this.endereco = endereco;
  }

  // FACTORY: cria usuário cliente (padrão do site)
  static criarCliente(nome: string, telefone: string): Usuario {
    return new Usuario(nome, telefone, TipoUsuario.CLIENTE);
  }

  // FACTORY: cria usuário admin
  static criarAdmin(nome: string, telefone: string): Usuario {
    return new Usuario(nome, telefone, TipoUsuario.ADMIN);
  }

  getNome() {
    return this.nome;
  }

  getTelefone() {
    return this.telefone;
  }

  getEndereco() {
    return this.endereco;
  }

  getTipo() {
    return this.tipo;
  }

  definirEndereco(endereco: Endereco): void {
    this.endereco = endereco;
  }

  isAdmin(): boolean {
    return this.tipo === TipoUsuario.ADMIN;
  }

  isCliente(): boolean {
    return this.tipo === TipoUsuario.CLIENTE;
  }

  promoverParaAdmin(): void {
    this.tipo = TipoUsuario.ADMIN;
  }

  toJSON(): UsuarioDTO {
    return {
      nome: this.nome,
      telefone: this.telefone,
      tipo: this.tipo,
      endereco: this.endereco
        ? {
            rua: this.endereco.getRua(),
            numero: this.endereco.getNumero(),
            bairro: this.endereco.getBairro(),
            complemento: this.endereco.getComplemento(),
          }
        : undefined,
    };
  }

  static fromJSON(json: UsuarioDTO): Usuario {
    const endereco = json.endereco
      ? new Endereco(
          json.endereco.rua,
          json.endereco.numero,
          json.endereco.bairro,
          json.endereco.complemento
        )
      : undefined;

    return new Usuario(
      json.nome,
      json.telefone,
      json.tipo ?? TipoUsuario.CLIENTE,
      endereco
    );
  }
}

//Usuario simples
//Extendido para endereço e login