// Components
import { Signature } from "components/signature";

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
  return (
    <a
      aria-label={ariaLabel}
      className="focus-ring hover:text-aqua-mint block py-2 transition-colors"
      href={href}
      onClick={onClick}
    >
      <Signature className="w-15.5" />
    </a>
  );
};
