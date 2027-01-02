// Components
import { Icon } from "components/icon";

export type TExternalLinkProps = {
  /**
   * The external link className.
   * @optional
   */
  className?: string;

  /**
   * The external link href.
   */
  href: string;

  /**
   * The external link label.
   */
  label: string;
};

export const ExternalLink: React.FC<TExternalLinkProps> = ({
  className = "",
  href,
  label,
}) => {
  return (
    <a
      className={`group/link focus-ring hover:text-aqua-mint inline-flex items-center gap-2 transition-colors ${className}`.trim()}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
      <Icon
        className="transition-[translate] duration-250 motion-safe:group-hover/link:translate-x-[3px] motion-safe:group-hover/link:-translate-y-[3px]"
        iconName="IoArrowUpRight"
        size={15}
      />
    </a>
  );
};
