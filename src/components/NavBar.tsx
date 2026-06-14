import { HStack, Text, Image } from "@chakra-ui/react"
import ColorModeSwitch from "./ColorModeSwitch"
import logo from "../assets/logo.webp"
import SearchInput from "./SearchInput"

interface Props {
  onSearch: (searchText: string) => void
}

const NavBar = ({ onSearch }: Props) => {
  return (
    // HStack aligns items horizontally
    <HStack padding="20px">
      <Image src={logo} alt="GameHub logo" boxSize="40px" />
      <Text>GameHub Logo</Text>
      <SearchInput onSearch={onSearch} />
      <ColorModeSwitch />
    </HStack>
  )
}

export default NavBar
