import { Navigate, useLocation } from "react-router-dom";
import { useUsuario } from "../hooks/useUsuario";
import type { ReactNode } from "react";

type Props = {
    children: ReactNode;
};

export function RotaPrivada({ children }: Props) {
    const { isAutenticado, isLoading } = useUsuario();
    const location = useLocation();

    if (isLoading) {
        return null;
    }

    if (!isAutenticado) {
        return <Navigate to="/login" replace state={{ from: location }}/>;
    }

    return <>{children}</>;
}