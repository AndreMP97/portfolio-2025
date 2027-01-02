/* eslint-disable sort-keys */

// Assets
import InternshipProject from "assets/internshipProject.webp";
import WeatherProject from "assets/weatherProject.webp";

// nanoid
import { nanoid } from "nanoid/non-secure";

// Types
import { TProjectCardProps } from "components/projectCard";

type TProjectsData = {
  id: string;
  props: TProjectCardProps;
};

export const projectsData: TProjectsData[] = [
  {
    id: nanoid(),
    props: {
      image: WeatherProject,
      imageAlt: "Weather app home screen",
      title: "Weather Forecast",
      description:
        "Search a place to get its current weather and tomorrow’s forecast. My first React project, chaining data from one third-party API into another.",
      link: {
        href: "https://andremp97.github.io/weather-app/",
        label: "Open live demo",
      },
      tags: [
        { id: nanoid(), description: "React" },
        { id: nanoid(), description: "Bootstrap" },
        { id: nanoid(), description: "REST APIs" },
      ],
    },
  },
  {
    id: nanoid(),
    props: {
      image: InternshipProject,
      imageAlt: "Four dashboards of the internship platform",
      title: "Internship Management Platform",
      description:
        "My final-year project at ISEP. Companies submit internship proposals, teachers and directors manage them, and students apply in one place.",
      link: {
        href: "https://github.com/AndreMP97/PESTA",
        label: "View source on GitHub",
      },
      tags: [
        { id: nanoid(), description: "React" },
        { id: nanoid(), description: "PHP" },
        { id: nanoid(), description: "Full stack" },
      ],
    },
  },
];
