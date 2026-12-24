
import type { ReactNode } from "react";
import { Selo as TipoSelo } from "../../domain/enums/Selo";

import "../../styles/components.css";

type Variant =
  | "promo"
  | "success"
  | "danger"
  | "dark"
  | "light"
  | "gradient";

type Props = {
  selo?: TipoSelo;
  label?: string;
  icon?: ReactNode;
  variant?: Variant;
};

const seloConfig: Record<
  TipoSelo,
  {
    icon: string;
    variant: Variant;
  }
> = {
  [TipoSelo.BEST_SELLER]: {
    icon: "🔥",
    variant: "gradient",
  },
  [TipoSelo.MEDITERRANEO]: {
    icon: "🫒",
    variant: "promo",
  },
  [TipoSelo.VEGETARIANO]: {
    icon: "🌱",
    variant: "success",
  },
  [TipoSelo.PROTEINA]: {
    icon: "💪",
    variant: "dark",
  },
  [TipoSelo.LOW_CARB]: {
    icon: "🥗",
    variant: "success",
  },
  [TipoSelo.CHEF]: {
    icon: "👨‍🍳",
    variant: "gradient",
  },
  [TipoSelo.ENERGIA]: {
    icon: "⚡",
    variant: "promo",
  },
  [TipoSelo.POS_TREINO]: {
    icon: "🏋️",
    variant: "dark",
  },
  [TipoSelo.LEVE]: {
    icon: "🍃",
    variant: "light",
  },
  [TipoSelo.FAVORITA]: {
    icon: "⭐",
    variant: "gradient",
  },
  [TipoSelo.FIBRAS]: {
    icon: "🌾",
    variant: "success",
  },
  [TipoSelo.SEM_LACTOSE]: {
    icon: "🥛",
    variant: "light",
  },
  [TipoSelo.ESCOLHA_DIA]: {
    icon: "📅",
    variant: "promo",
  },
  [TipoSelo.TREINO]: {
    icon: "🏃",
    variant: "dark",
  },
  [TipoSelo.START]: {
    icon: "🌅",
    variant: "success",
  },
  [TipoSelo.CONTROLE_CARBO]: {
    icon: "🥬",
    variant: "light",
  },
  [TipoSelo.SURPRESA]: {
    icon: "🎲",
    variant: "gradient",
  },

  // NOVOS SELOS
  [TipoSelo.INTEGRAL]: {
    icon: "🌾",
    variant: "success",
  },
  [TipoSelo.FRUTAS]: {
    icon: "🍓",
    variant: "promo",
  },
  [TipoSelo.OLEAGINOSAS]: {
    icon: "🥜",
    variant: "dark",
  },
};

export default function Selo({
  selo,
  label,
  icon,
  variant = "promo",
}: Props) {
  if (selo) {
    const config = seloConfig[selo];

    // Proteção para valores não cadastrados.
    if (!config) {
      console.warn(`Configuração não encontrada para o selo: ${selo}`);

      return null;
    }

    return (
      <div className={`selo selo-${config.variant}`}>
        <span className="selo-icon">{config.icon}</span>
        <span className="selo-label">{selo}</span>
      </div>
    );
  }

  // Modo manual
  if (!label) return null;

  return (
    <div className={`selo selo-${variant}`}>
      {icon && <span className="selo-icon">{icon}</span>}
      <span className="selo-label">{label}</span>
    </div>
  );
}
