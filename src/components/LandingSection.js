import React from "react";
import { Avatar, Heading, VStack } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";
import profilePic from "../images/profile.png";
const greeting = "Hello, I am Yusuf!";
const bio1 = "A Computer engineering student";
const bio2 = "building software and hardware";

const LandingSection = () => (
  <FullScreenSection
    justifyContent="center"
    alignItems="center"
    isDarkBackground
    backgroundColor="#2A4365"
  >
    <VStack spacing={8}>
      <Avatar src={profilePic} name="Yusuf" size="2xl" />
      <Heading as="h4" size="md">
        {greeting}
      </Heading>
      <VStack spacing={4}>
        <Heading size="2xl">{bio1}</Heading>
        <Heading size="2xl">{bio2}</Heading>
      </VStack>
    </VStack>
  </FullScreenSection>
);

export default LandingSection;
