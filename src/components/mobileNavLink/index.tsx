// Components
import { Icon } from "components/icon";
import { IconTile } from "components/iconTile";
import { TNavLinkProps } from "components/navLink";

// Hooks
import { useClickAnimation } from "hooks/useClickAnimation";

// Types
import { TIconName } from "components/icon/types";

export type TMobileNavLinkProps = TNavLinkProps & {
  /**
   * The section icon.
   * @optional
   */
  iconName?: TIconName;

  /**
   * The nav link additional onClick action.
   * @optional
   */
  onClick?: () => void;
};

export const MobileNavLink: React.FC<TMobileNavLinkProps> = ({
  iconName,
  id,
  isActive = false,
  label,
  onClick,
}) => {
  const { animateClick } = useClickAnimation();

  return (
    <a
      aria-current={isActive ? "true" : undefined}
      className={`focus-ring active:bg-midnight-navy flex items-center gap-4 rounded-xl border py-2 pr-4 pl-2.5 text-xl font-semibold ${isActive ? "border-aqua-mint/33 bg-midnight-navy text-aqua-mint" : "border-transparent text-white"}`}
      href={`#${id}`}
      onClick={(event) => {
        animateClick(event);
        onClick?.();
      }}
    >
      {iconName && (
        <IconTile
          className={isActive ? "bg-aqua-mint! text-navy-blue!" : ""}
          iconName={iconName}
        />
      )}
      {label}
      <Icon
        className="text-dusty-blue ml-auto"
        iconName="IoChevronForward"
        size={18}
      />
    </a>
  );
};
