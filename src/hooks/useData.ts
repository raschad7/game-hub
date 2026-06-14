import { useState, useEffect } from "react"
import apiClient from "../services/api-client"
import type { AxiosRequestConfig } from "axios" // 1. Import this!

interface FetchResponse<T> {
  count: number
  results: T[]
}

const useData = <T>(
  endpoint: string,
  requestConfig?: AxiosRequestConfig,
  deps?: any[],
) => {
  const [data, setData] = useState<T[]>([])
  const [error, setError] = useState("")
  const [isLoading, setLoading] = useState(false)

  useEffect(
    () => {
      const controller = new AbortController()

      setLoading(true)
      apiClient
        // 3. We spread the requestConfig inside the GET request using ...requestConfig
        .get<FetchResponse<T>>(endpoint, {
          signal: controller.signal,
          ...requestConfig,
        })
        .then((res) => {
          setData(res.data.results)
          setLoading(false)
        })
        .catch((err) => {
          if (err.name === "CanceledError") return
          setError(err.message)
          setLoading(false)
        })

      return () => controller.abort()

      // 4. We spread the deps array here. If the genre changes, the useEffect will run again!
    },
    deps ? [...deps] : [],
  )

  return { data, error, isLoading }
}

export default useData
