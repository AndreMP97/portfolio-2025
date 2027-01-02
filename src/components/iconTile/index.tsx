// Components
import { Icon } from "components/icon";

// Types
import { TIconName } from "components/icon/types";

export type TIconTileProps = {
  /**
   * The icon tile className.
   * @optional
   */
  className?: string;

  /**
   * The icon to display in the tile.
   */
  iconName: TIconName;

  /**
   * The icon tile size.
   * @default "md"
   */
  size?: TIconTileSize;
};

const iconTileSizes = {
  lg: { className: "h-15 w-15 rounded-xl", iconSize: 32 },
  md: { className: "h-12 w-12 rounded-xl", iconSize: 24 },
  sm: { className: "h-8.5 w-8.5 rounded-[9px]", iconSize: 20 },
} as const;

export type TIconTileSize = keyof typeof iconTileSizes;

export const IconTile: React.FC<TIconTileProps> = ({
  className = "",
  iconName,
  size = "md",
}) => {
  const { className: sizeClassName, iconSize } = iconTileSizes[size];

  return (
    <span
      className={`text-aqua-mint border-aqua-mint/20 bg-aqua-mint/10 grid shrink-0 place-items-center border transition-[background-color,box-shadow,color] duration-300 ${sizeClassName} ${className}`.trim()}
    >
      <Icon className="card-icon" iconName={iconName} size={iconSize} />
    </span>
  );
};
