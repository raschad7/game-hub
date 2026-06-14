import { Text } from "@chakra-ui/react"
import type { TextProps } from "@chakra-ui/react"

interface Props extends TextProps {
  rating: number
}

const Emoji = ({ rating, ...rest }: Props) => {
  // If the rating is less than 3, we don't show any emoji!
  if (rating < 3) return null

  // We map the numbers to actual Unicode emojis
  const emojiMap: { [key: number]: string } = {
    3: "😑",
    4: "👍",
    5: "🎯",
  }

  return (
    <Text {...rest} fontSize="2xl" title={emojiMap[rating]}>
      {emojiMap[rating]}
    </Text>
  )
}

export default Emoji
