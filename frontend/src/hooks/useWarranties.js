import { useApiData, useApiMutation } from './useApiData'
import { MOCK_WARRANTIES } from '../data/mockData'

export function useWarranties(params = {}) {
  const query = new URLSearchParams(params).toString()
  const hook = useApiData(`/warranties${query ? '?' + query : ''}`, MOCK_WARRANTIES)
  const { mutate } = useApiMutation()

  const createWarranty = (data) => mutate('post', '/warranties', data)

  return { ...hook, createWarranty }
}
