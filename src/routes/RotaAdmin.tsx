import { Navigate, useLocation } from "react-router-dom";
import { useUsuario } from "../hooks/useUsuario";
import type { ReactNode } from "react";
import { TipoUsuario } from "../domain/enums/TipoUsuario";

type Props = {
  children: ReactNode;
};

export function RotaAdmin({ children }: Props) {
  const { usuario, isLoading } = useUsuario();
  const location = useLocation();

  if (isLoading) return null;

  // não logado → login
  if (!usuario) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // logado mas NÃO é admin → bloqueia acesso
  if (usuario.getTipo() !== TipoUsuario.ADMIN) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
