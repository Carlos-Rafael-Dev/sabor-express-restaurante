import { Prato } from "./Prato";
import { Combo, type ComboDTO } from "./Combo";
import type { PratoDTO } from "./Prato";
import { CategoriaPrato } from "../enums/CategoriaPrato";

export class PratoFactory {
  static fromJSON(json: PratoDTO): Prato {
    // COMBO
    if (json.categoria === CategoriaPrato.COMBOS) {
      const comboDTO = json as ComboDTO;

      if (!Array.isArray(comboDTO.pratos)) {
        return Prato.fromJSON(json);
      }

      return Combo.fromJSON(comboDTO);
    }

    // PRATO SIMPLES
    return Prato.fromJSON(json);
  }
}