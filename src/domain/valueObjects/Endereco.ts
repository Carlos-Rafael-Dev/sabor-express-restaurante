export class Endereco {
  private rua: string;
  private numero: string;
  private bairro: string;
  private complemento: string;

  constructor(
    rua: string,
    numero: string,
    bairro: string,
    complemento: string
  ) {
    this.rua = rua;
    this.numero = numero;
    this.bairro = bairro;
    this.complemento = complemento;
  }

  getRua(): string {
    return this.rua;
  }

  getNumero(): string {
    return this.numero;
  }

  getBairro(): string {
    return this.bairro;
  }

  getComplemento(): string {
    return this.complemento;
  }

  formatar(): string {
    return `${this.rua}, ${this.numero} - ${this.bairro}${
      this.complemento ? `(${this.complemento})` : ""
    }`;
  }

  isValido(): boolean {
    return (
      this.rua.trim() !== "" &&
      this.numero.trim() !== "" &&
      this.bairro.trim() !== ""
    );
  }
}