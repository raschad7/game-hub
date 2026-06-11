import { HStack, Text, Image, Spacer } from "@chakra-ui/react"
import ColorModeSwitch from "./ColorModeSwitch"
import logo from "../assets/logo.webp"

const NavBar = () => {
  return (
    // HStack aligns items horizontally
    <HStack padding="20px">
      <Image src={logo} alt="GameHub logo" boxSize="40px" />
      <Text>GameHub Logo</Text>
      <Spacer />
      <ColorModeSwitch />
    </HStack>
  )
}

export default NavBar
