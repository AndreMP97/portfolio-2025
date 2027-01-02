// Types
import { TIconName } from "components/icon/types";

/**
 * What each icon does while the card is hovered.
 */
export const skillIconAnimations: Partial<Record<TIconName, string>> = {
  // The brackets open and the slash tilts
  IoCodeSlashOutline:
    "[&_path]:origin-center [&_path]:transition-[translate,rotate] [&_path]:duration-400 [&_path]:ease-spring motion-safe:group-hover:[&_.icon-bracket-left]:-translate-x-[34px] motion-safe:group-hover:[&_.icon-bracket-right]:translate-x-[34px] motion-safe:group-hover:[&_.icon-slash]:rotate-14",
  // The branch draws itself
  IoGitMergeOutline:
    "motion-safe:group-hover:[&_svg>*]:[stroke-dasharray:310] motion-safe:group-hover:[&_svg>*]:animate-branch-draw [&_svg>:nth-child(3)]:[animation-delay:0.15s]! [&_svg>:nth-child(5)]:[animation-delay:0.35s]! [&_svg>:nth-child(4)]:[animation-delay:0.7s]!",
  // The hammer strikes twice
  IoHammer:
    "[&_svg]:origin-[12%_88%] motion-safe:group-hover:[&_svg]:animate-hammer-strike",
  // The atom spins
  IoLogoReact:
    "motion-safe:[&_svg]:animate-[spin_9s_linear_infinite] [&_svg]:[animation-play-state:paused] group-hover:[&_svg]:[animation-play-state:running]",
  // The phone turns to landscape and back
  IoPhonePortraitOutline: "motion-safe:group-hover:[&_svg]:animate-phone-turn",
  // The needle revs
  IoSpeedometer:
    "[&_.icon-needle]:origin-[256px_297px] motion-safe:group-hover:[&_.icon-needle]:animate-needle-rev",
};
