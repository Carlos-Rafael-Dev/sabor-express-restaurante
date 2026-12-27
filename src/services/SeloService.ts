import { Prato } from "../domain/entities/Prato";
import { Combo } from "../domain/entities/Combo";
import { Selo } from "../domain/enums/Selo";
import { CategoriaPrato } from "../domain/enums/CategoriaPrato";
import { buscarIngrediente } from "../data/listaDeIngredientes";

type Ingrediente = NonNullable<
  ReturnType<typeof buscarIngrediente>
>;

export class SeloService {
  private static readonly MAX_SELOS = 2;

  private static contemCategoria(
    categorias: readonly CategoriaPrato[],
    categoria: CategoriaPrato
  ): boolean {
    return categorias.includes(categoria);
  }

  // IDs dos ingredientes usados para identificar características.
  private static readonly FRUTAS = [
    "i13", // Manga
    "i28", // Maçã
    "i29", // Frutas vermelhas
    "i30", // Banana
    "i36", // Maracujá
  ];

  private static readonly OLEAGINOSAS = [
    "e6", // Castanha de caju
    "e7", // Nozes
    "i40", // Amendoim
  ];

  private static readonly INTEGRAIS = [
    "i16", // Massa integral
    "i21", // Penne integral
    "e3", // Croutons integrais
  ];

  private static readonly MEDITERRANEOS = [
    "i2", // Tomate cereja
    "i4", // Pepino
    "i5", // Azeitona verde
    "i6", // Queijo feta
    "e10", // Azeite
  ];

  private static readonly INGREDIENTES_ANIMAIS = [
    "frango",
    "carne",
    "peixe",
    "atum",
    "salmão",
    "salmao",
    "camarão",
    "camarao",
    "peru",
    "bacon",
    "presunto",
    "linguiça",
    "linguica",
    "porco",
    "boi",
    "calabresa",
  ];

  // Ingredientes que podem conter lactose ou derivados.
  // Molhos são tratados com cautela porque sua composição
  // interna não está detalhada neste serviço.
  private static readonly POSSIVEIS_LACTEOS = [
    "leite",
    "queijo",
    "iogurte",
    "creme",
    "whey",
    "manteiga",
    "nata",
    "pesto",
    "caesar",
  ];

  // =========================
  // HELPERS NUTRICIONAIS
  // =========================

  private static calcularNutriente(
    prato: Prato,
    propriedade:
      | "kcalPor100g"
      | "proteinasPor100g"
      | "carboPor100g"
      | "fibraPor100g"
  ): number {
    return prato.getIngredientes().reduce((total, item) => {
      const ingrediente = buscarIngrediente(item.ingredienteId);

      if (!ingrediente) return total;

      return (
        total +
        (ingrediente[propriedade] * item.quantidade) / 100
      );
    }, 0);
  }

  private static calcularKcal(prato: Prato): number {
    return this.calcularNutriente(prato, "kcalPor100g");
  }

  private static calcularProteina(prato: Prato): number {
    return this.calcularNutriente(prato, "proteinasPor100g");
  }

  private static calcularCarbo(prato: Prato): number {
    return this.calcularNutriente(prato, "carboPor100g");
  }

  private static calcularFibra(prato: Prato): number {
    return this.calcularNutriente(prato, "fibraPor100g");
  }

  private static ingredientes(prato: Prato): Ingrediente[] {
    return prato
      .getIngredientes()
      .map((item) => buscarIngrediente(item.ingredienteId))
      .filter((item): item is Ingrediente => item != null);
  }

  private static idsIngredientes(prato: Prato): string[] {
    return prato
      .getIngredientes()
      .map((item) => item.ingredienteId);
  }

  private static possuiIngrediente(
    prato: Prato,
    ids: string[]
  ): boolean {
    const idsPrato = this.idsIngredientes(prato);
    return ids.some((id) => idsPrato.includes(id));
  }

  private static contarIngredientes(
    prato: Prato,
    ids: string[]
  ): number {
    const idsPrato = this.idsIngredientes(prato);

    return ids.filter((id) => idsPrato.includes(id)).length;
  }

  private static ehVegetariano(prato: Prato): boolean {
    const ingredientes = this.ingredientes(prato);

    return !ingredientes.some((ingrediente) => {
      const nome = ingrediente.nome.toLowerCase();

      return this.INGREDIENTES_ANIMAIS.some((animal) =>
        nome.includes(animal)
      );
    });
  }

  private static podeSerSemLactose(prato: Prato): boolean {
    const ingredientes = this.ingredientes(prato);

    return ingredientes.every((ingrediente) => {
      const nome = ingrediente.nome.toLowerCase();

      return !this.POSSIVEIS_LACTEOS.some((lacteo) =>
        nome.includes(lacteo)
      );
    });
  }

  private static ehMaisVendido(
    prato: Prato,
    ranking: Map<string, number>
  ): boolean {
    if (ranking.size === 0) return false;

    const valores = [...ranking.values()];
    const maiorValor = Math.max(...valores);

    if (maiorValor <= 0) return false;

    const lideres = valores.filter(
      (valor) => valor === maiorValor
    ).length;

    // Evita atribuir Best Seller a vários pratos empatados.
    return (
      lideres === 1 &&
      ranking.get(prato.getId()) === maiorValor
    );
  }

  private static adicionarSelo(
    selos: Selo[],
    selo: Selo
  ): void {
    if (!selos.includes(selo)) {
      selos.push(selo);
    }
  }

  // =========================
  // PRATOS
  // =========================

  static getSelosPrato(
    prato: Prato,
    ranking: Map<string, number>
  ): Selo[] {
    const categoria = prato.getCategoria();
    const selos: Selo[] = [];

    const kcal = this.calcularKcal(prato);
    const proteina = this.calcularProteina(prato);
    const carbo = this.calcularCarbo(prato);
    const fibra = this.calcularFibra(prato);

    const categoriasPrincipais: readonly CategoriaPrato[] = [
      CategoriaPrato.SALADAS,
      CategoriaPrato.MASSAS,
    ];

    const categoriaPrincipal = this.contemCategoria(
      categoriasPrincipais,
      categoria
    );

    const id = prato.getId();
    const ids = this.idsIngredientes(prato);

    // 1. Destaques editoriais específicos
    if (id === "p17") {
      this.adicionarSelo(selos, Selo.FAVORITA);
    }

    // 2. Popularidade
    if (this.ehMaisVendido(prato, ranking)) {
      this.adicionarSelo(
        selos,
        categoria === CategoriaPrato.SOBREMESAS
          ? Selo.FAVORITA
          : Selo.BEST_SELLER
      );
    }

    // 3. Características de composição
    if (categoriaPrincipal && this.ehVegetariano(prato)) {
      this.adicionarSelo(selos, Selo.VEGETARIANO);
    }

    if (
      categoriaPrincipal &&
      this.contarIngredientes(prato, this.MEDITERRANEOS) >= 3
    ) {
      this.adicionarSelo(selos, Selo.MEDITERRANEO);
    }

    if (
      categoria === CategoriaPrato.MASSAS &&
      this.possuiIngrediente(prato, this.INTEGRAIS)
    ) {
      this.adicionarSelo(selos, Selo.INTEGRAL);
    }

    const quantidadeFrutas = ids.filter((id) =>
      this.FRUTAS.includes(id)
    ).length;

    if (
      quantidadeFrutas >= 2 &&
      this.contemCategoria(
        [CategoriaPrato.BEBIDAS, CategoriaPrato.SOBREMESAS],
        categoria
      )
    ) {
      this.adicionarSelo(selos, Selo.FRUTAS);
    }

    if (this.possuiIngrediente(prato, this.OLEAGINOSAS)) {
      this.adicionarSelo(selos, Selo.OLEAGINOSAS);
    }

    // 4. Características nutricionais
    if (categoriaPrincipal && proteina >= 20) {
      this.adicionarSelo(selos, Selo.PROTEINA);
    }

    if (
      this.contemCategoria(
        [
          CategoriaPrato.SALADAS,
          CategoriaPrato.MASSAS,
          CategoriaPrato.SOBREMESAS,
        ],
        categoria
      ) &&
      fibra >= 5
    ) {
      this.adicionarSelo(selos, Selo.FIBRAS);
    }

    if (
      this.contemCategoria(
        [
          CategoriaPrato.SALADAS,
          CategoriaPrato.MASSAS,
          CategoriaPrato.SOBREMESAS,
        ],
        categoria
      ) &&
      carbo <= 20
    ) {
      this.adicionarSelo(selos, Selo.LOW_CARB);
    }

    // 5. Destaques específicos das bebidas
    if (categoria === CategoriaPrato.BEBIDAS) {
      switch (id) {
        case "p11":
          this.adicionarSelo(selos, Selo.ENERGIA);
          break;

        case "p12":
          this.adicionarSelo(selos, Selo.FRUTAS);
          break;

        case "p13":
          this.adicionarSelo(selos, Selo.POS_TREINO);
          break;

        case "p14":
          this.adicionarSelo(selos, Selo.LEVE);
          break;

        case "p15":
          this.adicionarSelo(selos, Selo.LEVE);
          break;
      }

      // Critérios nutricionais adicionais para bebidas
      if (proteina >= 10) {
        this.adicionarSelo(selos, Selo.POS_TREINO);
      }

      if (kcal >= 140) {
        this.adicionarSelo(selos, Selo.ENERGIA);
      }

      if (kcal <= 50) {
        this.adicionarSelo(selos, Selo.LEVE);
      }
    }

    // 6. Sobremesas
    if (
      categoria === CategoriaPrato.SOBREMESAS &&
      this.podeSerSemLactose(prato)
    ) {
      this.adicionarSelo(selos, Selo.SEM_LACTOSE);
    }

    return selos.slice(0, this.MAX_SELOS);
  }

  // =========================
  // COMBOS
  // =========================

  static getSelosCombo(combo: Combo): Selo[] {
    const pratos = combo.getPratos();

    if (pratos.length === 0) return [];

    const selos: Selo[] = [];

    const kcalTotal = pratos.reduce(
      (total, prato) => total + this.calcularKcal(prato),
      0
    );

    const proteinaTotal = pratos.reduce(
      (total, prato) => total + this.calcularProteina(prato),
      0
    );

    const carboTotal = pratos.reduce(
      (total, prato) => total + this.calcularCarbo(prato),
      0
    );

    const nome = combo.getNome().toLowerCase();
    const descricao = combo.getDescricao().toLowerCase();

    const temBebida = pratos.some(
      (prato) =>
        prato.getCategoria() === CategoriaPrato.BEBIDAS
    );

    const temSobremesa = pratos.some(
      (prato) =>
        prato.getCategoria() === CategoriaPrato.SOBREMESAS
    );

    const temCafeDaManha = pratos.some((prato) => {
      const nomePrato = prato.getNome().toLowerCase();

      return (
        nomePrato.includes("banana") ||
        nomePrato.includes("smoothie") ||
        nomePrato.includes("café da manhã")
      );
    });

    const todosVegetarianos = pratos.every((prato) =>
      this.ehVegetariano(prato)
    );

    const temIntegral = pratos.some((prato) =>
      this.possuiIngrediente(prato, this.INTEGRAIS)
    );

    const temFrutas = pratos.some((prato) =>
      this.possuiIngrediente(prato, this.FRUTAS)
    );

    // 1. Selos editoriais
    if (
      nome.includes("surpresa") ||
      descricao.includes("sorte")
    ) {
      this.adicionarSelo(selos, Selo.SURPRESA);
    } else if (
      nome.includes("dia") ||
      nome.includes("especial")
    ) {
      this.adicionarSelo(selos, Selo.ESCOLHA_DIA);
    }

    // 2. Perfil nutricional
    if (
      proteinaTotal >= 35 &&
      kcalTotal >= 500 &&
      kcalTotal <= 1200
    ) {
      this.adicionarSelo(selos, Selo.TREINO);
    }

    if (carboTotal <= 90) {
      this.adicionarSelo(selos, Selo.CONTROLE_CARBO);
    }

    // 3. Composição
    if (todosVegetarianos) {
      this.adicionarSelo(selos, Selo.VEGETARIANO);
    }

    if (temIntegral) {
      this.adicionarSelo(selos, Selo.INTEGRAL);
    }

    if (temFrutas) {
      this.adicionarSelo(selos, Selo.FRUTAS);
    }

    // 4. Combinação de itens
    if (temBebida && (temCafeDaManha || temSobremesa)) {
      this.adicionarSelo(selos, Selo.START);
    }

    return selos.slice(0, this.MAX_SELOS);
  }
}