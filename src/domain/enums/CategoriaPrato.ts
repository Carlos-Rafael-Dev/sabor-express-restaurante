//Categorias do restaurante
export const CategoriaPrato = {
    SALADAS: "SALADAS",
    MASSAS: "MASSAS",
    BEBIDAS: "BEBIDAS",
    SOBREMESAS: "SOBREMESAS",
    COMBOS: "COMBOS",
} as const;

export type CategoriaPrato = (typeof CategoriaPrato)[keyof typeof CategoriaPrato];