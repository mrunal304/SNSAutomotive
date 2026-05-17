import { useApiData, useApiMutation } from './useApiData'
import { MOCK_JOB_CARDS } from '../data/mockData'

export function useJobCards(params = {}) {
  const query = new URLSearchParams(params).toString()
  const hook = useApiData(`/jobcards${query ? '?' + query : ''}`, MOCK_JOB_CARDS)
  const { mutate, loading: mutating } = useApiMutation()

  const createJobCard = (data) => mutate('post', '/jobcards', data)
  const updateJobCard = (id, data) => mutate('put', `/jobcards/${id}`, data)

  return { ...hook, mutating, createJobCard, updateJobCard }
}
