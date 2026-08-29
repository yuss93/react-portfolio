import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc, url }) => {
  // Implement the UI for the Card component according to the instructions.
  // You should be able to implement the component with the elements imported above.
  // Feel free to import other UI components from Chakra UI if you wish to.
  return (
    <VStack
      backgroundColor="white"
      color="black"
      borderRadius="xl"
      alignItems="flex-start"
      spacing={4}
    >
      <Image src={imageSrc} alt={title} borderRadius="xl" objecFit="cover" height="400px" width="100%" />
      <VStack spacing={4} p={4} alignItems="flex-start">
        <Heading size="md">{title}</Heading>
        <Text color="gray.600">{description}</Text>
        <a href={url} target="_blank" rel="noopener noreferrer">
          <HStack spacing={2}>
            <Text>See more</Text>
            <FontAwesomeIcon icon={faArrowRight} size="1x" />
          </HStack>
        </a>
      </VStack>
    </VStack>
  );
};

export default Card;
