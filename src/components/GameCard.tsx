import { Card, CardBody, Heading, HStack, Image } from "@chakra-ui/react"
import type { Game } from "../hooks/useGames"
import PlatformIconList from "./PlatformIconList"
import CriticScore from "./CriticScore"

interface Props {
  game: Game
}

const GameCard = ({ game }: Props) => {
  return (
    <Card borderRadius={60} overflow="hidden" width={"300px"}>
      <Image src={game.background_image} />
      <CardBody>
        {/* We wrap the icons and score in an HStack to align them horizontally */}
        <HStack justifyContent="space-between" marginBottom={3}>
          <PlatformIconList
            platforms={game.parent_platforms.map((p) => p.platform)}
          />
          <CriticScore score={game.metacritic} />
        </HStack>

        <Heading fontSize="2xl">{game.name}</Heading>
      </CardBody>
    </Card>
  )
}

export default GameCard
