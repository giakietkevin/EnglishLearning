import { useEffect } from 'react'
import { useStore } from '../store/useStore'

export function useInitializeStore() {
  useEffect(() => {
    useStore.getState().loadFromStorage()
  }, [])
}
