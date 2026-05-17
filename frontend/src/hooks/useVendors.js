import { useApiData, useApiMutation } from './useApiData'
import { MOCK_VENDORS } from '../data/mockData'

export function useVendors(params = {}) {
  const query = new URLSearchParams(params).toString()
  const hook = useApiData(`/vendors${query ? '?' + query : ''}`, MOCK_VENDORS)
  const { mutate, loading: mutating } = useApiMutation()

  const createVendor = (data) => mutate('post', '/vendors', data)
  const updateVendor = (id, data) => mutate('put', `/vendors/${id}`, data)

  return { ...hook, mutating, createVendor, updateVendor }
}
