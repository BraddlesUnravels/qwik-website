import type { ProjectImagePair, ProjectSection } from "../../src/content/types";
import portraitDiagram from "../../src/media/diagrams/step-up-selected-action.svg?url&no-inline";
import landscapeDiagram from "../../src/media/diagrams/step-up-selected-action-desktop.svg?url&no-inline";

// Imported into a project only in an isolated verification checkout.
export const mediaFixtureImagePair: ProjectImagePair = {
  desktop: {
    src: "/__media-fixture/pair-landscape.svg",
    fullSrc: "/__media-fixture/pair-landscape-full.svg",
    w: 480,
    h: 240,
    alt: "Synthetic desktop screenshot",
    caption: "Synthetic desktop caption",
  },
  mobile: {
    src: "/__media-fixture/pair-portrait.svg",
    fullSrc: "/__media-fixture/pair-portrait-full.svg",
    w: 240,
    h: 480,
    alt: "Synthetic mobile screenshot",
    caption: "Synthetic mobile caption",
  },
};

export const mediaFixtureSections: ProjectSection[] = [
  {
    title: "Synthetic ordered screenshots",
    subsections: [
      {
        title: "Synthetic screenshot sequence",
        paragraphs: ["Ordered image fixture."],
        steps: ["Open settings", "Confirm changes"],
        imageLayout: "steps",
        images: [
          {
            src: "/__media-fixture/step-one-landscape.svg",
            fullSrc: "/__media-fixture/step-one-landscape-full.svg",
            w: 480,
            h: 240,
            alt: "First synthetic screenshot",
            caption: "First step caption",
          },
          {
            src: "/__media-fixture/step-two-landscape.svg",
            fullSrc: "/__media-fixture/step-two-landscape-full.svg",
            w: 480,
            h: 240,
            alt: "Second synthetic screenshot",
            caption: "Second step caption",
          },
        ],
      },
    ],
  },
  {
    title: "Synthetic responsive diagram",
    paragraphs: ["Equivalent synthetic diagrams."],
    responsiveDiagram: {
      mobile: {
        src: portraitDiagram,
        fullSrc: portraitDiagram,
        w: 700,
        h: 1732,
      },
      desktop: {
        src: landscapeDiagram,
        fullSrc: landscapeDiagram,
        w: 1460,
        h: 650,
      },
      alt: "Synthetic equivalent diagram",
      caption: "Synthetic diagram caption",
      tone: "diagram",
    },
  },
  {
    title: "Synthetic portrait image",
    paragraphs: ["Image disclosure fixture."],
    mobileMedia: {
      type: "image",
      image: {
        src: "/__media-fixture/portrait.svg",
        fullSrc: "/__media-fixture/portrait-full.svg",
        w: 240,
        h: 480,
        alt: "Synthetic portrait image",
        caption: "Synthetic portrait caption",
      },
    },
  },
  {
    title: "Synthetic manual recording",
    paragraphs: ["Manual video disclosure fixture."],
    mobileMedia: {
      type: "video",
      video: {
        id: "fixture-manual",
        title: "Synthetic manual recording",
        label: "Phone",
        src: "/__media-fixture/generated.webm",
        poster: "/__media-fixture/portrait.svg",
        width: 240,
        height: 480,
        seconds: 1,
        caption: "Synthetic recording caption",
        loop: true,
      },
    },
  },
  {
    title: "Synthetic automatic recording",
    paragraphs: ["Automatic video disclosure fixture."],
    mobileMedia: {
      type: "video",
      video: {
        id: "fixture-auto",
        title: "Synthetic automatic recording",
        label: "Phone",
        src: "/__media-fixture/generated.webm",
        poster: "/__media-fixture/portrait.svg",
        width: 240,
        height: 480,
        seconds: 1,
        caption: "Synthetic automatic recording caption",
        autoPlay: true,
        loop: true,
      },
    },
  },
];
