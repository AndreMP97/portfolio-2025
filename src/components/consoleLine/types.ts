export type TConsoleLine = {
  /**
   * The line id.
   */
  id: string;

  /**
   * Whether the line is typed letter by letter.
   * @default false
   */
  isTyped?: boolean;

  /**
   * The line text.
   */
  text: string;

  /**
   * Who wrote the line.
   */
  type: "error" | "input" | "message" | "output";
};
