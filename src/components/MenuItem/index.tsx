import { Combo } from "../../domain/entities/Combo";
import { Prato } from "../../domain/entities/Prato";
import { SeloService } from "../../services/SeloService";
import "../../styles/menu-item.css";
import Button from "../Button";
import Card from "../Card";
import Selo from "../Selo";

type Props = {
  prato: Prato;
  onAdd: (prato: Prato) => void;
  onVerIngredientes: (prato: Prato) => void;
  ativo: boolean;
  quantidade: number;
  // backend futuramente
  rankingVendas: Map<string, number>;
};

function formatarPrecoPartes(valor: number) {
  const [reais, centavos] = valor.toFixed(2).split(".");
  return { reais, centavos };
}

export default function MenuItem({
  prato,
  onAdd,
  onVerIngredientes,
  ativo,
  quantidade,
  rankingVendas,
}: Props) {
  const isCombo = prato instanceof Combo;

  const selos = isCombo
    ? SeloService.getSelosCombo(prato as Combo)
    : SeloService.getSelosPrato(prato, rankingVendas);

  const { reais, centavos } = formatarPrecoPartes(prato.getPreco());

  return (
    <Card className={`menu-item-card ${ativo ? "menu-item-card--ativo" : ""}`}>
      <div className={`menu-item ${ativo ? "ativo" : ""}`}>
        {/* IMAGEM + SELOS NA HORIZONTAL */}
        <div className="menu-item-topo">
          <img
            src={prato.getImagem()}
            alt={prato.getNome()}
            className="menu-item-img"
          />

          {selos.length > 0 && (
            <div className="menu-item-selos menu-item-selos--horizontal">
              {selos.map((selo) => (
                <Selo key={selo} selo={selo} />
              ))}
            </div>
          )}
        </div>

        {/* CORPO */}
        <div className="menu-item-corpo">
          <h3 className="menu-item-titulo">{prato.getNome()}</h3>

          <p className="menu-item-preco">
            <span className="moeda">R$</span>
            <span className="reais">{reais}</span>
            <span className="centavos">,{centavos}</span>
          </p>

          <p className="menu-item-descricao">
            <span className="menu-item-check" aria-hidden="true">
              ✓
            </span>
            <span>{prato.getDescricao()}</span>
          </p>

          {isCombo && (
            <div className="menu-item-combo">
              <strong>Itens inclusos:</strong>
              <ul>
                {(prato as Combo).getPratos().map((item) => (
                  <li key={item.getId()}>{item.getNome()}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* AÇÕES */}
        <div className="menu-item-acoes">
          <Button
            className={`menu-item-btn-add ${ativo ? "is-ativo" : ""}`}
            onClick={() => onAdd(prato)}
            active={ativo}
          >
            {ativo ? `Já adicionei (${quantidade})` : "Adicionar ao pedido"}
          </Button>

          <Button
            variant="secondary"
            className="menu-item-btn-ingredientes"
            onClick={() => onVerIngredientes(prato)}
          >
            Ver ingredientes
          </Button>
        </div>
      </div>
    </Card>
  );
}