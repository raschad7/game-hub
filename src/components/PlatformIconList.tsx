import { HStack, Icon } from "@chakra-ui/react"
import type { Platform } from "../hooks/useGames"
// Import the icons we want to use!
import {
  FaWindows,
  FaPlaystation,
  FaXbox,
  FaApple,
  FaLinux,
  FaAndroid,
} from "react-icons/fa"
import { MdPhoneIphone } from "react-icons/md"
import { SiVinted } from "react-icons/si"
import { BsGlobe } from "react-icons/bs"
import type { IconType } from "react-icons"

interface Props {
  platforms: Platform[]
}

const PlatformIconList = ({ platforms }: Props) => {
  // This is our Icon Map! We map the API slug to a specific React Icon
  const iconMap: { [key: string]: IconType } = {
    pc: FaWindows,
    playstation: FaPlaystation,
    xbox: FaXbox,
    nintendo: SiVinted,
    mac: FaApple,
    linux: FaLinux,
    android: FaAndroid,
    ios: MdPhoneIphone,
    web: BsGlobe,
  }

  return (
    <HStack marginY={"20px"}>
      {platforms.map((platform) => (
        // Instead of <Text>, we use Chakra's <Icon> component.
        // We look up the correct icon inside our map using the platform's slug!
        <Icon key={platform.id} as={iconMap[platform.slug]} color="gray.500" />
      ))}
    </HStack>
  )
}

export default PlatformIconList
