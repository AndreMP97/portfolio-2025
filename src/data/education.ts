/* eslint-disable sort-keys */

// Config
import { sectionKeys } from "config/sections";

// nanoid
import { nanoid } from "nanoid/non-secure";

// Types
import { TEducationCardProps } from "components/educationCard";
import { educationCardType } from "components/educationCard/types";

type TEducationData = {
  id: string;
  props: TEducationCardProps;
};

export const educationData: TEducationData[] = [
  {
    id: nanoid(),
    props: {
      title: "Bachelor of Science in Electrical and Computer Engineering",
      place: "ISEP - Instituto Superior de Engenharia do Porto",
      startDate: "2018",
      endDate: "2022",
      description:
        "A hands-on degree with multiple software projects along the way.",
      link: {
        href: `#${sectionKeys.projects}`,
        label: "Final project: Internship Management Platform",
      },
      tags: [
        { id: nanoid(), description: "Electronics" },
        { id: nanoid(), description: "Automation" },
        { id: nanoid(), description: "Networks" },
        { id: nanoid(), description: "IoT" },
        { id: nanoid(), description: "Renewable energy" },
      ],
      type: educationCardType.university,
    },
  },
];
