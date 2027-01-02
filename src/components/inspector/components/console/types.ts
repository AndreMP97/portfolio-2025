export type TConsoleCommand = {
  /**
   * Whether the command is one of the buttons below the input.
   * @default false
   */
  isSuggested?: boolean;

  /**
   * What the visitor types.
   */
  name: string;

  /**
   * The answer.
   */
  output: string;

  /**
   * The section that the page scrolls to.
   * @optional
   */
  sectionId?: string;
};
