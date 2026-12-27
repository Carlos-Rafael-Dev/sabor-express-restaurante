//Status do pedido
export const StatusPedido = {
    ABERTO: "ABERTO",
    PREPARANDO: "PREPARANDO",
    EM_ROTA: "EM_ROTA",
    FINALIZADO: "FINALIZADO",
    CANCELADO: "CANCELADO"
} as const;

export type StatusPedido = (typeof StatusPedido)[keyof typeof StatusPedido]
