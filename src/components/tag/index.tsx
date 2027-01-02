export type TTagProps = {
  /**
   * The tag description.
   */
  description: string;
};

export const Tag: React.FC<TTagProps> = ({ description }) => {
  return (
    <span className="text-aqua-mint bg-charcoal-navy block rounded-full px-3 py-[3px] text-sm leading-[1.6] font-semibold">
      {description}
    </span>
  );
};
