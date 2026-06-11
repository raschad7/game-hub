import { Badge } from "@chakra-ui/react"

interface Props {
  score: number
}

const CriticScore = ({ score }: Props) => {
  // Determine the color based on how good the score is!
  let color = score > 75 ? "green" : score > 60 ? "yellow" : ""

  return (
    // paddingX makes it a bit wider, borderRadius makes the edges slightly curved
    <Badge colorScheme={color} fontSize="14px" paddingX={2} borderRadius="4px">
      {score}
    </Badge>
  )
}

export default CriticScore
