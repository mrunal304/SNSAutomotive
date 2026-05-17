import { useApiData, useApiMutation } from './useApiData'
import { MOCK_INQUIRIES } from '../data/mockData'

export function useInquiries(params = {}) {
  const query = new URLSearchParams(params).toString()
  const hook = useApiData(`/inquiries${query ? '?' + query : ''}`, MOCK_INQUIRIES)
  const { mutate, loading: mutating } = useApiMutation()

  const createInquiry = (data) => mutate('post', '/inquiries', data)
  const updateInquiry = (id, data) => mutate('put', `/inquiries/${id}`, data)
  const deleteInquiry = (id) => mutate('delete', `/inquiries/${id}`)

  return { ...hook, mutating, createInquiry, updateInquiry, deleteInquiry }
}
