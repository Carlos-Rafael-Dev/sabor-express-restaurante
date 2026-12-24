import { Combo } from "../../domain/entities/Combo";
import { Prato } from "../../domain/entities/Prato";
import { SeloService } from "../../services/SeloService";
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

  return (
    <Card>
      <div className={`menu-item ${ativo ? "ativo" : ""}`}>
        {/* IMAGEM + SELOS */}
        <div className="menu-item-topo">
          <img src={prato.getImagem()} alt={prato.getNome()} />

          {/* SELAGEM */}
          <div className="menu-item-selos">
            {selos.map((selo) => (
              <Selo key={selo} selo={selo} />
            ))}
          </div>
        </div>

        <h3>{prato.getNome()}</h3>
        <p>{prato.getDescricao()}</p>

        <p>R$ {prato.getPreco().toFixed(2)}</p>

        {/*quando o prato for combo, exibir os pratos inclusos */}
        {/*solução instanceof*/}
        {isCombo && (
          <>
            <strong>Itens inclusos:</strong>
            <ul>
              {(prato as Combo).getPratos().map((item) => (
                <li key={item.getId()}>{item.getNome()}</li>
              ))}
            </ul>
          </>
        )}
        {/* Quando clicar no botao ver ingredientes abrir o ingredienteModal*/}
        <Button variant="secondary" onClick={() => onVerIngredientes(prato)}>
          Ver Ingredientes
        </Button>

        <Button onClick={() => onAdd(prato)} active={ativo}>
          {ativo ? `Já adicionei (${quantidade})` : "Adicionar"}
        </Button>
      </div>
    </Card>
  );
}
