import { HStack, Image, Text } from "@chakra-ui/react" // 1. Import Image from Chakra
import React from "react"
import hero from "../assets/logo.svg"

const NavBar = () => {
  return (
    <HStack>
      <Image src={hero} alt="Logo" boxSize="50px" />
      <Text>Nav Bar</Text>
    </HStack>
  )
}

export default NavBar
