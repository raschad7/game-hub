import { Card, CardBody, Heading, HStack, Image } from "@chakra-ui/react"
import type { Game } from "../hooks/useGames"
import PlatformIconList from "./PlatformIconList"
import CriticScore from "./CriticScore"
import getCroppedImageUrl from "../services/image-url"
import Emoji from "./Emoji"

interface Props {
  game: Game
}

const GameCard = ({ game }: Props) => {
  return (
    <Card height="100%" borderRadius={60} overflow="hidden">
      <Image src={getCroppedImageUrl(game.background_image)} />
      <CardBody>
        <HStack justifyContent="space-between" marginBottom={3}>
          <PlatformIconList
            platforms={game.parent_platforms.map((p) => p.platform)}
          />
          <CriticScore score={game.metacritic} />
        </HStack>

        <Heading fontSize="2xl">
          <Emoji rating={game.rating_top} marginTop={1} />
          {game.name}
        </Heading>
      </CardBody>
    </Card>
  )
}

export default GameCard
