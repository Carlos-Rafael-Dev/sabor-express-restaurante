//Entidade Prato
//Representa um item do cardápio
import { buscarIngrediente } from "../../data/listaDeIngredientes";
import type { CategoriaPrato } from "../enums/CategoriaPrato";
import type { Selo } from "../enums/Selo";
import type { IngredientePrato } from "../valueObjects/IngredientePrato";

export type PratoDTO = {
  id: string;
  imagem: string;
  nome: string;
  descricao: string;
  preco: number;
  categoria: CategoriaPrato;
  ingredientes: IngredientePrato[];
  selos: Selo[];
};

export class Prato {
  public readonly id: string;
  public imagem: string;
  public nome: string;
  public descricao: string;
  public preco: number;
  public categoria: CategoriaPrato;
  public ingredientes: IngredientePrato[];
  public selos: Selo[];

  constructor(
    id: string,
    imagem: string,
    nome: string,
    descricao: string,
    preco: number,
    categoria: CategoriaPrato,
    ingredientes: IngredientePrato[],
    selos: Selo[] = []
  ) {
    this.id = id;
    this.imagem = imagem;
    this.nome = nome;
    this.descricao = descricao;
    this.preco = preco;
    this.categoria = categoria;
    this.ingredientes = ingredientes;
    this.selos = selos;
  }

  getId() {
    return this.id;
  }

  getImagem() {
    return this.imagem;
  }

  getNome() {
    return this.nome;
  }

  getDescricao() {
    return this.descricao;
  }

  getPreco(): number {
    return this.preco;
  }

  getCategoria() {
    return this.categoria;
  }

  getIngredientes(): IngredientePrato[] {
    return this.ingredientes.map((i) => ({ ...i }));
  }

  getSelo() {
    return this.selos;
  }

  get kcalTotal(): number {
    return this.ingredientes.reduce((total, ing) => {
      const ativo = ing.obrigatorio || (ing.selecionado ?? true);
      if (!ativo) return total;

      const base = buscarIngrediente(ing.ingredienteId);
      if (!base) return total;

      const kcal = (ing.quantidade * base.kcalPor100g) / 100;
      return total + kcal;
    }, 0);
  }

  totalIngredientesSelecionados(): number {
    return this.ingredientes.filter(
      (i) => i.obrigatorio || (i.selecionado ?? true)
    ).length;
  }

  toggleIngrediente(ingredienteId: string): Prato {
    const ingredientesAtualizados = this.ingredientes.map((ing) => {
      if (ing.ingredienteId === ingredienteId && !ing.obrigatorio) {
        const atualSelecionado = ing.selecionado ?? true;
        return {
          ...ing,
          selecionado: !atualSelecionado,
        };
      }

      return { ...ing };
    });

    return this.clonarComIngredientes(ingredientesAtualizados);
  }

  private clonarComIngredientes(novos: IngredientePrato[]): Prato {
    return new Prato(
      this.id,
      this.imagem,
      this.nome,
      this.descricao,
      this.preco,
      this.categoria,
      novos,
      this.selos
    );
  }

  ingredientesRemovidos(pratoOriginal: Prato): string[] {
    return pratoOriginal
      .getIngredientes()
      .filter((orig) => orig && (orig.obrigatorio || (orig.selecionado ?? true)))
      .filter((orig) => {
        const atual = this.ingredientes.find(
          (i) => i.ingredienteId === orig.ingredienteId
        );

        const ativoAtual = atual
          ? atual.obrigatorio || (atual.selecionado ?? true)
          : false;

        return !ativoAtual;
      })
      .map(
        (ing) =>
          buscarIngrediente(ing.ingredienteId)?.nome ?? ing.ingredienteId
      );
  }

  static fromJSON(json: PratoDTO): Prato {
    return new Prato(
      json.id,
      json.imagem,
      json.nome,
      json.descricao,
      Number(json.preco),
      json.categoria,
      json.ingredientes.map((ing) => ({ ...ing })),
      json.selos ?? []
    );
  }

  toJSON(): PratoDTO {
    return {
      id: this.id,
      imagem: this.imagem,
      nome: this.nome,
      descricao: this.descricao,
      preco: this.preco,
      categoria: this.categoria,
      ingredientes: this.ingredientes,
      selos: this.selos,
    };
  }

  clonar(): Prato {
    return new Prato(
      this.id,
      this.imagem,
      this.nome,
      this.descricao,
      this.preco,
      this.categoria,
      this.ingredientes.map((i) => ({ ...i })),
      this.selos
    );
  }
}

//Encapsulado: ninguem mexe diretamente nos dados