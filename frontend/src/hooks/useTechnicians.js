import { useApiData, useApiMutation } from './useApiData'
import { MOCK_TECHNICIANS } from '../data/mockData'

export function useTechnicians(params = {}) {
  const query = new URLSearchParams(params).toString()
  const hook = useApiData(`/technicians${query ? '?' + query : ''}`, MOCK_TECHNICIANS)
  const { mutate, loading: mutating } = useApiMutation()

  const createTechnician = (data) => mutate('post', '/technicians', data)
  const updateTechnician = (id, data) => mutate('put', `/technicians/${id}`, data)

  return { ...hook, mutating, createTechnician, updateTechnician }
}
