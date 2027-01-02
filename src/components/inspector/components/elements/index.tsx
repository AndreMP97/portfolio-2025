// Framer-motion
import { motion } from "framer-motion";

// Constants
import { elementsPanelAnimations } from "./constants";

type TElement = {
  attributes: {
    name: string;
    value: string;
  }[];
  tag: string;
};

export type TElementsPanelProps = {
  /**
   * The elements inside the main one.
   */
  children: (TElement & {
    id: string;
    isHighlighted?: boolean;
  })[];

  /**
   * The main element.
   */
  element: TElement;
};

const OpeningTag: React.FC<TElement> = ({ attributes, tag }) => (
  <>
    {"<"}
    <span className="text-aqua-mint">{tag}</span>
    {attributes.map(({ name, value }) => (
      <span key={name}>
        <span className="text-[#8fb7ff]">{` ${name}`}</span>
        {"="}
        <span className="text-lavender-blue">{`"${value}"`}</span>
      </span>
    ))}
  </>
);

export const ElementsPanel: React.FC<TElementsPanelProps> = ({
  children,
  element,
}) => {
  return (
    <motion.pre
      variants={elementsPanelAnimations.container}
      className="text-misty-blue h-full overflow-auto px-3.5 py-5.5 font-mono leading-[1.9] wrap-anywhere whitespace-pre-wrap md:px-4.5"
    >
      <motion.code
        variants={elementsPanelAnimations.line}
        className="hover:bg-aqua-mint/7 block"
      >
        <OpeningTag {...element} />
        &gt;
      </motion.code>
      {children.map(({ attributes, id, isHighlighted = false, tag }) => (
        <motion.code
          key={id}
          variants={
            isHighlighted
              ? elementsPanelAnimations.highlightedLine
              : elementsPanelAnimations.line
          }
          className={
            isHighlighted
              ? "bg-aqua-mint/11 -mx-3.5 block pl-9 shadow-[inset_2px_0_var(--color-aqua-mint)] md:-mx-4.5 md:pl-10"
              : "hover:bg-aqua-mint/7 block pl-5.5"
          }
        >
          <OpeningTag attributes={attributes} tag={tag} /> /&gt;
        </motion.code>
      ))}
      <motion.code
        variants={elementsPanelAnimations.line}
        className="hover:bg-aqua-mint/7 block"
      >
        &lt;/<span className="text-aqua-mint">{element.tag}</span>&gt;
      </motion.code>
    </motion.pre>
  );
};
