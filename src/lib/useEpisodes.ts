import { useEffect, useMemo, useState } from 'react'
import { EPISODES, type Episode } from '../data/episodes'
import { fetchEpisodes } from './podcast'

interface EpisodesState {
  episodes: Episode[]
  isLoading: boolean
  error: Error | null
}

export function useEpisodes(): EpisodesState {
  const [episodes, setEpisodes] = useState<Episode[]>(EPISODES)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let isMounted = true

    async function loadEpisodes() {
      try {
        const nextEpisodes = await fetchEpisodes()
        if (isMounted) {
          setEpisodes(nextEpisodes)
          setError(null)
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err : new Error('Episodes could not be loaded'))
        }
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    loadEpisodes()

    return () => {
      isMounted = false
    }
  }, [])

  return useMemo(
    () => ({
      episodes,
      isLoading,
      error,
    }),
    [episodes, error, isLoading],
  )
}
