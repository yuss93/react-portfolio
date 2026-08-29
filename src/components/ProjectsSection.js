import React from "react";
import FullScreenSection from "./FullScreenSection";
import { Box, Heading } from "@chakra-ui/react";
import Card from "./Card";

const projects = [
  {
    title: "Movie Discovery App",
    description:
      "React app built on the TMDB API with search, routing between views, and a favorite list managed through Context - no page reloads.",
    url: "https://github.com/yuss93/movie-app",
    getImageSrc: () => require("../images/photo1.png"),
  },
  {
    title: "Chef-AI",
    description:
      "AI-powered recipe generator that builds professional recipes from a dish description and time constraint. FastAPI backend with Google Vertex AI for content and image generation.",
    url: "https://github.com/yuss93/CHEF-AI",
    getImageSrc: () => require("../images/chef-AI.png"),
  },
  {
    title: "Task Tracker",
    description:
      "Full-stack task management app with user authentication, dynamic progress tracking, SQLite persistence and session management via Flask-Login.",
    url: "https://github.com/yuss93/task-tracker-flask",
    getImageSrc: () => require("../images/photo3.jpg"),
  },
  {
    title: "Mansion of Destiny",
    description:
      "Console adventure game in C++ using abstract classes, inheritance and polymorphism — ported to the browser with JavaScript, Web Audio API, boss combat and a global leaderboard.",
    url: "https://yuss93.github.io/mansion-of-destiny/",
    getImageSrc: () => require("../images/mansion.png"),
  },
  {
    title: "Wordle",
    description:
      "The word-guessing game rebuilt from scratch with vanilla JavaScript, HTML and CSS — keyboard input, letter-state feedback and win/loss handling.",
    url: "https://yuss93.github.io/wordle/",
    getImageSrc: () => require("../images/wordle.png"),
  },
  {
    title: "Split Bill",
    description:
      "Bill-splitting tool that divides a total equally or by custom per-person amounts, with live recalculation as values change.",
    url: "https://yuss93.github.io/split-bill/",
    getImageSrc: () => require("../images/bill.png"),
  },
];

const ProjectsSection = () => {
  return (
    <FullScreenSection
      backgroundColor="#14532d"
      isDarkBackground
      p={8}
      alignItems="flex-start"
      spacing={8}
    >
      <Heading as="h1" id="projects-section">
        Featured Projects
      </Heading>
      <Box
        display="grid"
        gridTemplateColumns="repeat(2,minmax(0,1fr))"
        gridGap={8}
      >
        {projects.map((project) => (
          <Card
            key={project.title}
            title={project.title}
            description={project.description}
            url={project.url}
            imageSrc={project.getImageSrc()}
          />
        ))}
      </Box>
    </FullScreenSection>
  );
};

export default ProjectsSection;
