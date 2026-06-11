import { useState, useEffect } from "react"
import apiClient from "../services/api-client"

//for game icons
export interface Platform {
  id: number
  name: string
  slug: string
}

// We define the shape of our Game object
export interface Game {
  id: number
  name: string
  background_image: string
  parent_platforms: { platform: Platform }[]
  metacritic: number
}

// RAWG API returns data wrapped in a "results" array
interface FetchGamesResponse {
  count: number
  results: Game[]
}

const useGames = () => {
  const [games, setGames] = useState<Game[]>([])
  const [error, setError] = useState("")
  const [isLoading, setLoading] = useState(false)

  useEffect(() => {
    // We use an AbortController to cancel the fetch if the component unmounts
    const controller = new AbortController()

    setLoading(true)
    apiClient
      .get<FetchGamesResponse>("/games", { signal: controller.signal })
      .then((res) => {
        setGames(res.data.results)
        setLoading(false)
      })
      .catch((err) => {
        if (err.name === "CanceledError") return
        setError(err.message)
      })

    return () => controller.abort()
  }, [])

  return { games, error, isLoading }
}

export default useGames
