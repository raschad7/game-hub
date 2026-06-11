import { useState, useEffect } from "react"
import apiClient from "../services/api-client"

// We define the shape of our Game object
export interface Game {
  id: number
  name: string
  background_image: string
}

// RAWG API returns data wrapped in a "results" array
interface FetchGamesResponse {
  count: number
  results: Game[]
}

const useGames = () => {
  const [games, setGames] = useState<Game[]>([])
  const [error, setError] = useState("")

  useEffect(() => {
    // We use an AbortController to cancel the fetch if the component unmounts
    const controller = new AbortController()

    apiClient
      .get<FetchGamesResponse>("/games", { signal: controller.signal })
      .then((res) => setGames(res.data.results))
      .catch((err) => {
        if (err.name === "CanceledError") return
        setError(err.message)
      })

    return () => controller.abort()
  }, [])

  return { games, error }
}

export default useGames
