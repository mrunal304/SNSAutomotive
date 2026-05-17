import { useApiData } from './useApiData'
import { MOCK_ANALYTICS } from '../data/mockData'

export function useAnalytics() {
  return useApiData('/analytics', MOCK_ANALYTICS)
}
