//Serviço de mensagem WhatsApp
import { Pedido } from "../domain/entities/Pedido";
import { Usuario } from "../domain/entities/Usuario";
import type { StatusPedido } from "../domain/enums/StatusPedido";

export class WhatsAppService {
  static gerarMensagem(pedido: Pedido, usuario: Usuario): string {
    const itensFormatados = pedido
      .getItens()
      .map((item) => {
        const descricao = item.getDescricao();

        let linha = `- ${descricao.nome} (x${item.getQuantidade()})`;

        if (descricao.observacao) {
          linha += `\n obs: ${descricao.observacao}`;
        }

        return linha;
      })
      .join("\n");

    return `
🛎️ *Novo Pedido*
    
Olá! 
👤 Cliente: ${usuario.getNome()}
📞 Telefone: ${usuario.getTelefone()}
📍 Endereço: ${usuario.getEndereco()?.formatar()}
    
🧾 *Itens do pedido*
${itensFormatados}

💰 total: R$ ${pedido.calcularTotal().toFixed(2)}

*Formas de pagamento aceitas:*
- 💸 Pix
- 💳 Cartão de crédito
- 💳 Cartão de débito
- 💵 Dinheiro

Por favor, informe a forma de pagamento.

Obrigado(a)!
        `.trim();
  }

  static gerarLink(numero: string, mensagem: string): string {
    const texto = encodeURIComponent(mensagem.normalize("NFC"));
    return `https://api.whatsapp.com/send?phone=${numero}&text=${texto}`;
  }

  static gerarMensagemStatus(pedido: Pedido, status: StatusPedido): string {
    const numeroCurto = pedido.getId().slice(0, 8).toUpperCase();
    const nomeCliente = pedido.getNomeUsuario();

    const mapaStatus: Record<StatusPedido, string> = {
      ABERTO: "🛎️ Pedido confirmado! Já recebemos seu pedido e em breve iniciaremos a preparação.",
      PREPARANDO: "🍳 Seu pedido está em preparação!",
      EM_ROTA: "🚗 Seu pedido saiu para entrega!",
      FINALIZADO: "✅ Seu pedido foi entregue com sucesso!",
      CANCELADO: "❌ Seu pedido foi cancelado.",
    };

    return `
📦 *Atualização do Pedido #${numeroCurto}*

Olá, *${nomeCliente}*! 👋

${mapaStatus[status]}

Qualquer dúvida, estamos à disposição.
Obrigado pela preferência! 💚
    `.trim();
  }

  static enviarMensagem(numero: string, mensagem: string) {
    if (!numero) return;

    const numeroFormatado = numero.replace(/\D/g, "");
    const link = this.gerarLink(`55${numeroFormatado}`, mensagem);
  
    window.open(link, "_blank");
  }
}

//Serviço = integração externa
