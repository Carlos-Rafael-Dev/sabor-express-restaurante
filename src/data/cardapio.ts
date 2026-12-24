import { Combo } from "../domain/entities/Combo";
import { Prato } from "../domain/entities/Prato";
import { CategoriaPrato } from "../domain/enums/CategoriaPrato";
import { ComboDoDiaService } from "../services/ComboDoDiaService";

import saladaFitImg from "../assets/saladas/express.jpg";
import saladaMediterraneaImg from "../assets/saladas/mediterranea.jpg";
import saladaCaesarImg from "../assets/saladas/caesar.jpg";
import saladaVeggiePowerImg from "../assets/saladas/veggie.jpg";
import saladaTropicalImg from "../assets/saladas/tropical.webp";

import massaIntegralImg from "../assets/massas/integral.jpg";
import massaFettucineImg from "../assets/massas/fettuccine.jpg";
import massaPenneImg from "../assets/massas/penne.jpg";
import massaTagliatelleImg from "../assets/massas/Tagliatelle.jpg";
import massaEspagueteLowCarbImg from "../assets/massas/lowcarb.jpg";

import sucoEnergiaVerdeImg from "../assets/sucos/verde.jpg";
import sucoAntioxidanteBerryImg from "../assets/sucos/berry.jpg";
import sucoSmoothieBananaImg from "../assets/sucos/smoothie.jpg";
import sucoChaGeladoHibiscoImg from "../assets/sucos/tea-hibisco.jpg";
import sucoAguaSaborizadaImg from "../assets/sucos/agua-saborizada.jpg";

import sobremessaMouseImg from "../assets/sobremessas/mouse-maracuja.jpg";
import sobremessaPudimImg from "../assets/sobremessas/pudim-chia.jpg";
import sobremessaBrownieImg from "../assets/sobremessas/brownie.jpg";
import sobremessaCremeAmendoimImg from "../assets/sobremessas/creme-amendoim.jpg";
import sobremessaSaladaFrutasImg from "../assets/sobremessas/salada-frutas.jpg";

// As quantidades dos ingredientes são expressas em gramas por porção.
// Ingredientes obrigatórios não podem ser removidos pelo cliente;
// os opcionais podem ser personalizados, mas já vêm selecionados.
export const cardapio: (Prato | Combo)[] = [
  new Prato(
    "p1",
    saladaFitImg,
    "Salada Fit Express",
    "Alface, frango grelhado, tomate-cereja, ovo, cenoura e abacate com molho cítrico de azeite e limão.",
    27.9,
    CategoriaPrato.SALADAS,
    [
      { ingredienteId: "i1", quantidade: 60, obrigatorio: true, selecionado: true },
      { ingredienteId: "i3", quantidade: 100, obrigatorio: true, selecionado: true },
      { ingredienteId: "i2", quantidade: 50, obrigatorio: false, selecionado: true },
      { ingredienteId: "e1", quantidade: 50, obrigatorio: false, selecionado: true },
      { ingredienteId: "i11", quantidade: 30, obrigatorio: false, selecionado: true },
      { ingredienteId: "i12", quantidade: 35, obrigatorio: false, selecionado: true },
      { ingredienteId: "e10", quantidade: 8, obrigatorio: true, selecionado: true },
      { ingredienteId: "i33", quantidade: 10, obrigatorio: true, selecionado: true },
    ]
  ),

  new Prato(
    "p2",
    saladaMediterraneaImg,
    "Salada Mediterrânea",
    "Alface, tomate-cereja, pepino, azeitona verde, queijo feta e grão-de-bico temperados com azeite e limão.",
    29.9,
    CategoriaPrato.SALADAS,
    [
      { ingredienteId: "i1", quantidade: 60, obrigatorio: true, selecionado: true },
      { ingredienteId: "i2", quantidade: 50, obrigatorio: false, selecionado: true },
      { ingredienteId: "i4", quantidade: 40, obrigatorio: false, selecionado: true },
      { ingredienteId: "i5", quantidade: 15, obrigatorio: false, selecionado: true },
      { ingredienteId: "i6", quantidade: 25, obrigatorio: false, selecionado: true },
      { ingredienteId: "i10", quantidade: 70, obrigatorio: true, selecionado: true },
      { ingredienteId: "e10", quantidade: 8, obrigatorio: true, selecionado: true },
      { ingredienteId: "i33", quantidade: 10, obrigatorio: false, selecionado: true },
    ]
  ),

  new Prato(
    "p3",
    saladaCaesarImg,
    "Salada Caesar Light",
    "Alface americana, frango grelhado, tomate-cereja, parmesão, croutons integrais e molho Caesar light.",
    28.5,
    CategoriaPrato.SALADAS,
    [
      { ingredienteId: "i7", quantidade: 70, obrigatorio: true, selecionado: true },
      { ingredienteId: "i3", quantidade: 100, obrigatorio: true, selecionado: true },
      { ingredienteId: "i2", quantidade: 40, obrigatorio: false, selecionado: true },
      { ingredienteId: "e2", quantidade: 10, obrigatorio: false, selecionado: true },
      { ingredienteId: "e3", quantidade: 15, obrigatorio: false, selecionado: true },
      { ingredienteId: "i9", quantidade: 20, obrigatorio: true, selecionado: true },
    ]
  ),

  new Prato(
    "p4",
    saladaVeggiePowerImg,
    "Salada Veggie Power",
    "Salada vegetal com alface, abóbora, quinoa, cenoura, beterraba, tomate-cereja e sementes de girassol.",
    26.9,
    CategoriaPrato.SALADAS,
    [
      { ingredienteId: "i1", quantidade: 50, obrigatorio: true, selecionado: true },
      { ingredienteId: "e15", quantidade: 60, obrigatorio: true, selecionado: true },
      { ingredienteId: "e13", quantidade: 60, obrigatorio: true, selecionado: true },
      { ingredienteId: "i11", quantidade: 35, obrigatorio: false, selecionado: true },
      { ingredienteId: "e14", quantidade: 40, obrigatorio: false, selecionado: true },
      { ingredienteId: "i2", quantidade: 40, obrigatorio: false, selecionado: true },
      { ingredienteId: "e5", quantidade: 10, obrigatorio: false, selecionado: true },
    ]
  ),

  new Prato(
    "p5",
    saladaTropicalImg,
    "Salada Tropical",
    "Alface, manga, peito de peru, pepino e castanha de caju com molho cítrico de azeite e limão.",
    27.5,
    CategoriaPrato.SALADAS,
    [
      { ingredienteId: "i1", quantidade: 55, obrigatorio: true, selecionado: true },
      { ingredienteId: "i13", quantidade: 60, obrigatorio: true, selecionado: true },
      { ingredienteId: "i15", quantidade: 80, obrigatorio: true, selecionado: true },
      { ingredienteId: "i4", quantidade: 35, obrigatorio: false, selecionado: true },
      { ingredienteId: "e6", quantidade: 12, obrigatorio: false, selecionado: true },
      { ingredienteId: "e10", quantidade: 6, obrigatorio: true, selecionado: true },
      { ingredienteId: "i33", quantidade: 10, obrigatorio: true, selecionado: true },
    ]
  ),

  new Prato(
    "p6",
    massaIntegralImg,
    "Massa Integral com Frango ao Pesto",
    "Massa integral com frango grelhado, molho pesto e tomate-cereja.",
    32.9,
    CategoriaPrato.MASSAS,
    [
      { ingredienteId: "i16", quantidade: 160, obrigatorio: true, selecionado: true },
      { ingredienteId: "i3", quantidade: 100, obrigatorio: true, selecionado: true },
      { ingredienteId: "i18", quantidade: 25, obrigatorio: true, selecionado: true },
      { ingredienteId: "i2", quantidade: 50, obrigatorio: false, selecionado: true },
    ]
  ),

  new Prato(
    "p7",
    massaFettucineImg,
    "Fettuccine de Abobrinha ao Molho de Tomate",
    "Fios de abobrinha salteados com molho de tomate e parmesão.",
    29.9,
    CategoriaPrato.MASSAS,
    [
      { ingredienteId: "i19", quantidade: 200, obrigatorio: true, selecionado: true },
      { ingredienteId: "i20", quantidade: 90, obrigatorio: true, selecionado: true },
      { ingredienteId: "e2", quantidade: 12, obrigatorio: false, selecionado: true },
      { ingredienteId: "e10", quantidade: 5, obrigatorio: true, selecionado: true },
    ]
  ),

  new Prato(
    "p8",
    massaPenneImg,
    "Penne Integral ao Molho de Iogurte",
    "Penne integral com molho cremoso de iogurte, pepino e hortelã.",
    31.5,
    CategoriaPrato.MASSAS,
    [
      { ingredienteId: "i21", quantidade: 160, obrigatorio: true, selecionado: true },
      { ingredienteId: "i22", quantidade: 60, obrigatorio: true, selecionado: true },
      { ingredienteId: "i4", quantidade: 30, obrigatorio: false, selecionado: true },
      { ingredienteId: "i35", quantidade: 3, obrigatorio: false, selecionado: true },
    ]
  ),

  new Prato(
    "p9",
    massaTagliatelleImg,
    "Tagliatelle ao Molho de Cogumelos",
    "Tagliatelle com cogumelos salteados e molho leve.",
    33.9,
    CategoriaPrato.MASSAS,
    [
      { ingredienteId: "i23", quantidade: 160, obrigatorio: true, selecionado: true },
      { ingredienteId: "i24", quantidade: 100, obrigatorio: true, selecionado: true },
      { ingredienteId: "i26", quantidade: 60, obrigatorio: true, selecionado: true },
      { ingredienteId: "e10", quantidade: 5, obrigatorio: false, selecionado: true },
    ]
  ),

  new Prato(
    "p10",
    massaEspagueteLowCarbImg,
    "Espaguete Low Carb de Cenoura",
    "Cenoura em fios com frango grelhado e molho cítrico de limão e azeite.",
    28.9,
    CategoriaPrato.MASSAS,
    [
      { ingredienteId: "i11", quantidade: 180, obrigatorio: true, selecionado: true },
      { ingredienteId: "i3", quantidade: 90, obrigatorio: true, selecionado: true },
      { ingredienteId: "e10", quantidade: 6, obrigatorio: true, selecionado: true },
      { ingredienteId: "i33", quantidade: 12, obrigatorio: false, selecionado: true },
    ]
  ),

  new Prato(
    "p11",
    sucoEnergiaVerdeImg,
    "Suco Energia Verde",
    "Bebida batida de couve, maçã, limão e água.",
    12.9,
    CategoriaPrato.BEBIDAS,
    [
      { ingredienteId: "i27", quantidade: 25, obrigatorio: true, selecionado: true },
      { ingredienteId: "i28", quantidade: 100, obrigatorio: true, selecionado: true },
      { ingredienteId: "i33", quantidade: 20, obrigatorio: false, selecionado: true },
      { ingredienteId: "i34", quantidade: 200, obrigatorio: true, selecionado: true },
    ]
  ),

  new Prato(
    "p12",
    sucoAntioxidanteBerryImg,
    "Suco de Frutas Vermelhas",
    "Bebida refrescante preparada com frutas vermelhas, limão e água.",
    14.5,
    CategoriaPrato.BEBIDAS,
    [
      { ingredienteId: "i29", quantidade: 120, obrigatorio: true, selecionado: true },
      { ingredienteId: "i33", quantidade: 10, obrigatorio: false, selecionado: true },
      { ingredienteId: "i34", quantidade: 180, obrigatorio: true, selecionado: true },
    ]
  ),

  new Prato(
    "p13",
    sucoSmoothieBananaImg,
    "Smoothie Proteico de Banana",
    "Smoothie de banana com whey protein, amendoim e água.",
    15.9,
    CategoriaPrato.BEBIDAS,
    [
      { ingredienteId: "i30", quantidade: 120, obrigatorio: true, selecionado: true },
      { ingredienteId: "i31", quantidade: 25, obrigatorio: true, selecionado: true },
      { ingredienteId: "i40", quantidade: 10, obrigatorio: false, selecionado: true },
      { ingredienteId: "i34", quantidade: 180, obrigatorio: true, selecionado: true },
    ]
  ),

  new Prato(
    "p14",
    sucoChaGeladoHibiscoImg,
    "Chá Gelado de Hibisco com Limão",
    "Infusão gelada de hibisco com limão e um toque de mel.",
    11.9,
    CategoriaPrato.BEBIDAS,
    [
      { ingredienteId: "i32", quantidade: 5, obrigatorio: true, selecionado: true },
      { ingredienteId: "i33", quantidade: 15, obrigatorio: false, selecionado: true },
      { ingredienteId: "i34", quantidade: 250, obrigatorio: true, selecionado: true },
      { ingredienteId: "i42", quantidade: 8, obrigatorio: false, selecionado: true },
    ]
  ),

  new Prato(
    "p15",
    sucoAguaSaborizadaImg,
    "Água Saborizada Express",
    "Água aromatizada com pepino, limão e hortelã.",
    9.9,
    CategoriaPrato.BEBIDAS,
    [
      { ingredienteId: "i34", quantidade: 300, obrigatorio: true, selecionado: true },
      { ingredienteId: "i4", quantidade: 25, obrigatorio: false, selecionado: true },
      { ingredienteId: "i33", quantidade: 15, obrigatorio: false, selecionado: true },
      { ingredienteId: "i35", quantidade: 3, obrigatorio: false, selecionado: true },
    ]
  ),

  new Prato(
    "p16",
    sobremessaMouseImg,
    "Creme de Maracujá com Chia",
    "Creme gelado de maracujá e chia, preparado com água e um toque de mel.",
    12.9,
    CategoriaPrato.SOBREMESAS,
    [
      { ingredienteId: "i36", quantidade: 80, obrigatorio: true, selecionado: true },
      { ingredienteId: "i37", quantidade: 15, obrigatorio: true, selecionado: true },
      { ingredienteId: "i34", quantidade: 60, obrigatorio: true, selecionado: true },
      { ingredienteId: "i42", quantidade: 8, obrigatorio: false, selecionado: true },
    ]
  ),

  new Prato(
    "p17",
    sobremessaPudimImg,
    "Pudim de Chia e Frutas Vermelhas",
    "Pudim de chia hidratada com água e coberto com frutas vermelhas.",
    13.9,
    CategoriaPrato.SOBREMESAS,
    [
      { ingredienteId: "i37", quantidade: 20, obrigatorio: true, selecionado: true },
      { ingredienteId: "i34", quantidade: 120, obrigatorio: true, selecionado: true },
      { ingredienteId: "i29", quantidade: 70, obrigatorio: true, selecionado: true },
      { ingredienteId: "i42", quantidade: 5, obrigatorio: false, selecionado: true },
    ]
  ),

  new Prato(
    "p18",
    sobremessaBrownieImg,
    "Quadradinho de Cacau e Amendoim",
    "Doce de cacau, amendoim triturado e mel, sem promessa de restrição alimentar.",
    14.5,
    CategoriaPrato.SOBREMESAS,
    [
      { ingredienteId: "i39", quantidade: 18, obrigatorio: true, selecionado: true },
      { ingredienteId: "i40", quantidade: 35, obrigatorio: true, selecionado: true },
      { ingredienteId: "i42", quantidade: 18, obrigatorio: true, selecionado: true },
    ]
  ),

  new Prato(
    "p19",
    sobremessaCremeAmendoimImg,
    "Creme Proteico de Amendoim",
    "Creme batido de banana, amendoim e whey protein com água.",
    13.5,
    CategoriaPrato.SOBREMESAS,
    [
      { ingredienteId: "i40", quantidade: 20, obrigatorio: true, selecionado: true },
      { ingredienteId: "i31", quantidade: 20, obrigatorio: true, selecionado: true },
      { ingredienteId: "i30", quantidade: 80, obrigatorio: true, selecionado: true },
      { ingredienteId: "i34", quantidade: 30, obrigatorio: true, selecionado: true },
    ]
  ),

  new Prato(
    "p20",
    sobremessaSaladaFrutasImg,
    "Salada de Frutas com Mel e Hortelã",
    "Manga, maçã, banana e frutas vermelhas com mel e hortelã.",
    11.9,
    CategoriaPrato.SOBREMESAS,
    [
      { ingredienteId: "i13", quantidade: 40, obrigatorio: true, selecionado: true },
      { ingredienteId: "i28", quantidade: 40, obrigatorio: true, selecionado: true },
      { ingredienteId: "i30", quantidade: 40, obrigatorio: true, selecionado: true },
      { ingredienteId: "i29", quantidade: 40, obrigatorio: false, selecionado: true },
      { ingredienteId: "i42", quantidade: 8, obrigatorio: false, selecionado: true },
      { ingredienteId: "i35", quantidade: 2, obrigatorio: false, selecionado: true },
    ]
  ),
];

// Os combos usam os pratos acima, sem duplicar a composição dos ingredientes.
cardapio.push(
  new Combo(
    "c1",
    massaIntegralImg,
    "Combo Dia Leve",
    "Salada Caesar Light acompanhada de suco de frutas vermelhas.",
    CategoriaPrato.COMBOS,
    [],
    cardapio.filter((prato) => prato.getId() === "p3" || prato.getId() === "p12")
  ),

  new Combo(
    "c2",
    saladaFitImg,
    "Combo Fitness",
    "Massa integral com frango ao pesto e smoothie proteico de banana.",
    CategoriaPrato.COMBOS,
    [],
    cardapio.filter((prato) => prato.getId() === "p6" || prato.getId() === "p13")
  ),

  new Combo(
    "c3",
    massaPenneImg,
    "Combo Kids",
    "Espaguete de cenoura, suco de frutas vermelhas e pudim de chia.",
    CategoriaPrato.COMBOS,
    [],
    cardapio.filter(
      (prato) =>
        prato.getId() === "p10" ||
        prato.getId() === "p12" ||
        prato.getId() === "p17"
    )
  ),

  new Combo(
    "c4",
    sucoSmoothieBananaImg,
    "Combo Café da Manhã",
    "Smoothie proteico de banana acompanhado de doce de cacau e amendoim.",
    CategoriaPrato.COMBOS,
    [],
    cardapio.filter((prato) => prato.getId() === "p13" || prato.getId() === "p18")
  ),

  new Combo(
    "c5",
    massaEspagueteLowCarbImg,
    "Combo Vegetariano",
    "Salada Veggie Power, espaguete de cenoura e água saborizada.",
    CategoriaPrato.COMBOS,
    [],
    cardapio.filter(
      (prato) =>
        prato.getId() === "p4" ||
        prato.getId() === "p10" ||
        prato.getId() === "p15"
    )
  ),

  new Combo(
    "c6",
    sobremessaBrownieImg,
    "Combo Cogumelos e Chia",
    "Tagliatelle ao molho de cogumelos, pudim de chia e chá gelado de hibisco.",
    CategoriaPrato.COMBOS,
    [],
    cardapio.filter(
      (prato) =>
        prato.getId() === "p9" ||
        prato.getId() === "p17" ||
        prato.getId() === "p14"
    )
  ),

  new Combo(
    "c7",
    sucoEnergiaVerdeImg,
    "Combo Energia Express",
    "Tagliatelle ao molho de cogumelos, pudim de chia e chá gelado de hibisco.",
    CategoriaPrato.COMBOS,
    [],
    cardapio.filter(
      (prato) =>
        prato.getId() === "p9" ||
        prato.getId() === "p17" ||
        prato.getId() === "p14"
    )
  ),

  ComboDoDiaService.gerar(cardapio)
);