// Entidade e metodos Pedido (coração do sistema)
// Retorna vários Pratos
// Carrinho + regras
import { StatusPedido } from "../enums/StatusPedido";
import { ItemPedido } from "./ItemPedido";
import type { DescricaoItem, ItemPedidoDTO } from "./ItemPedido";
import type { Prato } from "./Prato";
import { Endereco } from "../valueObjects/Endereco";

export type FormaPagamentoPedido =
  | "PIX"
  | "CARTAO_CREDITO"
  | "CARTAO_DEBITO"
  | "DINHEIRO";

export type EnderecoDTO = {
  rua: string;
  numero: string;
  bairro: string;
  complemento: string;
};

export type PedidoDTO = {
  id: string;
  dataCriacao: string;
  dataFinalizacao?: string;
  itens: ItemPedidoDTO[];
  status: StatusPedido;
  nomeUsuario: string;
  telefoneUsuario: string;
  endereco?: EnderecoDTO;
  formaPagamento?: FormaPagamentoPedido;
  trocoPara?: string;
};

export class Pedido {
  private id: string;
  private dataCriacao: Date;
  private dataFinalizacao?: Date;
  private itens: ItemPedido[];
  private status: StatusPedido;
  private nomeUsuario: string;
  private telefoneUsuario: string;
  private endereco?: Endereco;
  private formaPagamento?: FormaPagamentoPedido;
  private trocoPara?: string;

  constructor(
    nomeUsuario: string,
    telefoneUsuario: string,
    endereco?: Endereco,
    formaPagamento?: FormaPagamentoPedido,
    trocoPara?: string
  ) {
    this.id = crypto.randomUUID();
    this.dataCriacao = new Date();
    this.dataFinalizacao = undefined;
    this.itens = [];
    this.status = StatusPedido.ABERTO;
    this.nomeUsuario = nomeUsuario;
    this.telefoneUsuario = telefoneUsuario;
    this.endereco = endereco;
    this.formaPagamento = formaPagamento;
    this.trocoPara = trocoPara;
  }

  getId(): string {
    return this.id;
  }

  getNomeUsuario(): string {
    return this.nomeUsuario;
  }

  getTelefoneUsuario(): string {
    return this.telefoneUsuario;
  }

  getEndereco(): Endereco | undefined {
    return this.endereco;
  }

  definirEndereco(endereco?: Endereco) {
    this.endereco = endereco;
  }

  getFormaPagamento(): FormaPagamentoPedido | undefined {
    return this.formaPagamento;
  }

  definirFormaPagamento(
    formaPagamento?: FormaPagamentoPedido,
    trocoPara?: string
  ) {
    this.formaPagamento = formaPagamento;
    this.trocoPara = formaPagamento === "DINHEIRO" ? trocoPara : undefined;
  }

  getTrocoPara(): string | undefined {
    return this.trocoPara;
  }

  getDataInicial() {
    return this.dataCriacao;
  }

  getDataInicialFormatada(): string {
    return this.dataCriacao.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  }

  getHorarioInicial(): string {
    return this.dataCriacao.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  getHorarioFinal(): string | null {
    if (!this.dataFinalizacao) return null;

    return this.dataFinalizacao.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  setNome(nome: string) {
    this.nomeUsuario = nome;
  }

  setTelefone(telefone: string) {
    this.telefoneUsuario = telefone;
  }

  adicionarItem(item: ItemPedido) {
    this.itens.push(item);
  }

  removerItem(index: number) {
    this.itens.splice(index, 1);
  }

  calcularTotal(): number {
    return this.itens.reduce((total, item) => total + item.getTotal(), 0);
  }

  aumentarQuantidadeItem(index: number) {
    const item = this.itens[index];
    if (!item) return;

    item.aumentarQuantidade();
  }

  diminuirQuantidadeItem(index: number) {
    const item = this.itens[index];
    if (!item) return;

    item.diminuirQuantidade();

    // opcional: remover item se quantidade chegar a 0
    if (item.isVazio()) {
      this.removerItem(index);
    }
  }

  getItens(): readonly ItemPedido[] {
    return this.itens;
  }

  confirmarPedido() {
    this.status = StatusPedido.ABERTO;
    this.dataCriacao = new Date();
  }

  iniciarPreparacao() {
    this.status = StatusPedido.PREPARANDO;
  }

  sairParaEntrega() {
    this.status = StatusPedido.EM_ROTA;
  }

  finalizarPedido() {
    this.status = StatusPedido.FINALIZADO;
    this.dataFinalizacao = new Date();
  }

  cancelarPedido() {
    this.status = StatusPedido.CANCELADO;
    this.dataFinalizacao = new Date();
  }

  atualizarStatus(novoStatus: StatusPedido) {
    if (this.status === novoStatus) return;

    this.status = novoStatus;

    const statusFinal =
      novoStatus === StatusPedido.FINALIZADO ||
      novoStatus === StatusPedido.CANCELADO;

    if (statusFinal && !this.dataFinalizacao) {
      this.dataFinalizacao = new Date();
    }
  }

  avancarStatus(novoStatus: StatusPedido) {
    switch (novoStatus) {
      case StatusPedido.PREPARANDO:
        this.iniciarPreparacao();
        break;

      case StatusPedido.EM_ROTA:
        this.sairParaEntrega();
        break;

      case StatusPedido.FINALIZADO:
        this.finalizarPedido();
        break;

      case StatusPedido.CANCELADO:
        this.cancelarPedido();
        break;
    }
  }

  getStatus() {
    return this.status;
  }

  getStatusLabel(): string {
    switch (this.status) {
      case StatusPedido.PREPARANDO:
        return "Preparando";

      case StatusPedido.EM_ROTA:
        return "Em rota";

      case StatusPedido.FINALIZADO:
        return "Finalizado";

      case StatusPedido.CANCELADO:
        return "Cancelado";

      default:
        return "Em aberto";
    }
  }

  getResumoPedido(): DescricaoItem[] {
    return this.itens.map((item) => item.getDescricao());
  }

  pratoJaNoCarrinho(prato: Prato): number {
    return this.itens.findIndex(
      (item) => item.getPrato().getId() === prato.getId()
    );
  }

  adicionarOuIncrementar(item: ItemPedido): "ADICIONADO" | "ATUALIZADO" {
    const index = this.pratoJaNoCarrinho(item.getPrato());

    if (index >= 0) {
      this.itens[index].aumentarQuantidade();
      return "ATUALIZADO";
    }

    this.itens.push(item);
    return "ADICIONADO";
  }

  getQuantidadePorPrato(prato: Prato): number {
    const item = this.itens.find(
      (item) => item.getPrato().getId() === prato.getId()
    );

    return item ? item.getQuantidade() : 0;
  }

  toJSON(): PedidoDTO {
    return {
      id: this.id,
      dataCriacao: this.dataCriacao.toISOString(),
      dataFinalizacao: this.dataFinalizacao
        ? this.dataFinalizacao.toISOString()
        : undefined,
      itens: this.itens.map((item) => item.toJSON()),
      status: this.status,
      nomeUsuario: this.nomeUsuario,
      telefoneUsuario: this.telefoneUsuario,
      endereco: this.endereco
        ? {
            rua: this.endereco.getRua(),
            numero: this.endereco.getNumero(),
            bairro: this.endereco.getBairro(),
            complemento: this.endereco.getComplemento(),
          }
        : undefined,
      formaPagamento: this.formaPagamento,
      trocoPara: this.trocoPara,
    };
  }

  static fromJSON(json: PedidoDTO): Pedido {
    const endereco = json.endereco
      ? new Endereco(
          json.endereco.rua,
          json.endereco.numero,
          json.endereco.bairro,
          json.endereco.complemento
        )
      : undefined;

    const pedido = new Pedido(
      json.nomeUsuario ?? "Cliente",
      json.telefoneUsuario ?? "",
      endereco,
      json.formaPagamento,
      json.trocoPara
    );

    pedido.id = json.id;

    pedido.dataCriacao = new Date(json.dataCriacao);
    pedido.dataFinalizacao = json.dataFinalizacao
      ? new Date(json.dataFinalizacao)
      : undefined;

    pedido.itens = json.itens.map((item) => ItemPedido.fromJSON(item));
    pedido.status = json.status;

    return pedido;
  }
}