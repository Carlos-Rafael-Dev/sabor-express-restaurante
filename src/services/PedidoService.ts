import { Pedido } from "../domain/entities/Pedido";
import { StatusPedido } from "../domain/enums/StatusPedido";
import { WhatsAppService } from "../services/WhatsAppService";

export class PedidoService {
  static criarPedido(pedido: Pedido): Pedido {
    this.notificarStatus(pedido, StatusPedido.ABERTO);
    return pedido;
  }

  static atualizarStatus(
    pedido: Pedido,
    novoStatus: StatusPedido
  ): Pedido {
    const statusAnterior = pedido.getStatus();

    if (statusAnterior === novoStatus) return pedido;

    pedido.avancarStatus(novoStatus);

    this.notificarStatus(pedido, novoStatus);

    return pedido;
  }

  private static notificarStatus(pedido: Pedido, status: StatusPedido) {
    const telefoneCliente = pedido.getTelefoneUsuario();

    if (!telefoneCliente) return;

    const mensagem = WhatsAppService.gerarMensagemStatus(pedido, status);
    WhatsAppService.enviarMensagem(telefoneCliente, mensagem);
  }
}
