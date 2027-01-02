// nanoid
import { nanoid } from "nanoid/non-secure";

// Types
import { TAboutParagraphProps } from "components/aboutParagraph";

type TAboutData = {
  /**
   * The paragraphs to render.
   */
  paragraphs: (TAboutParagraphProps & {
    /**
     * The id of the paragraph.
     */
    id: string;
  })[];
};

export const aboutData: TAboutData = {
  paragraphs: [
    {
      highlight: "inspected the elements of a website",
      id: nanoid(),
      paragraph:
        "I live in Portugal and enjoy creating applications that can be used by everyone on the internet. It started at a young age, when I inspected the elements of a website and ended up learning the basics of HTML and CSS.",
    },
    {
      id: nanoid(),
      paragraph:
        "A degree in Electrical and Computer Engineering gave me the foundations. Today I build web and mobile interfaces, and in my free time I enjoy experimenting with new technologies.",
    },
  ],
};
