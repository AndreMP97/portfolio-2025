// Components
import { Signature } from "components/signature";

// Hooks
import { useClickAnimation } from "hooks/useClickAnimation";

export type TLogoLinkProps = {
  /**
   * The logo aria-label.
   */
  ariaLabel: string;

  /**
   * The button href.
   */
  href: string;

  /**
   * The logo additional onClick action.
   * @optional
   */
  onClick?: () => void;
};

export const LogoLink: React.FC<TLogoLinkProps> = ({
  ariaLabel,
  href,
  onClick,
}) => {
  const { animateClick } = useClickAnimation();

  return (
    <a
      aria-label={ariaLabel}
      className="focus-ring hover:text-aqua-mint block py-2 transition-colors"
      href={href}
      onClick={(event) => {
        animateClick(event);
        onClick?.();
      }}
    >
      <Signature className="w-15.5" />
    </a>
  );
};
