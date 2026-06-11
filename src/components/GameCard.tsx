import { Card, CardBody, Heading, Image } from "@chakra-ui/react"
import type { Game } from "../hooks/useGames"

interface Props {
  game: Game
}

const GameCard = ({ game }: Props) => {
  return (
    // borderRadius curves the edges, overflow="hidden" prevents the image from spilling out of the curves
    <Card borderRadius={60} overflow="hidden">
      <Image src={game.background_image} />
      <CardBody>
        <Heading fontSize="2xl">{game.name}</Heading>
      </CardBody>
    </Card>
  )
}

export default GameCard
