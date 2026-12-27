export const TipoUsuario = {
    CLIENTE: "CLIENTE",
    ADMIN: "ADMIN",
} as const;

export type TipoUsuario = (typeof TipoUsuario)[keyof typeof TipoUsuario]