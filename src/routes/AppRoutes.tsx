import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import PedidoPage from "../pages/Pedido";
import EnderecoPage from "../pages/Endereco";

import { RotaPrivada } from "./RotaPrivada";
import Checkout from "../pages/Checkout";
import UsuarioPage from "../pages/User";
import AdminPedidosPage from "../pages/admin/AdminPedidosPage";
import AdminSenhaPage from "../pages/admin/AdminSenhaPage";
import { RotaAdmin } from "./RotaAdmin";
import AdminCatalogoPage from "../pages/admin/AdminCatalogoPage";
import AdminDashboardPage from "../pages/admin/AdminDashboardPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/carrinho" element={<PedidoPage />} />
      <Route path="/usuario" element={<UsuarioPage />} />
      <Route path="/admin/senha" element={<AdminSenhaPage />} />

      {/* Rotas protegidas */}
      <Route
        path="/endereco"
        element={
          <RotaPrivada>
            <EnderecoPage />
          </RotaPrivada>
        }
      />

      <Route
        path="/checkout"
        element={
          <RotaPrivada>
            <Checkout />
          </RotaPrivada>
        }
      />

      <Route
        path="/admin/pedidos"
        element={
          <RotaAdmin>
            <AdminPedidosPage />
          </RotaAdmin>
        }
      />

      <Route
        path="/admin/catalogo"
        element={
          <RotaAdmin>
            <AdminCatalogoPage />
          </RotaAdmin>
        }
      />

      <Route
        path="/admin/catalogo/novo-prato"
        element={
          <RotaAdmin>
            <AdminCatalogoPage />
          </RotaAdmin>
        }
      />

      <Route 
      path="/admin/dashboard" 
      element={
      <RotaAdmin>
      <AdminDashboardPage />
      </RotaAdmin>} />
    </Routes>
  );
}
