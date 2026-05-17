import { useApiData, useApiMutation } from './useApiData'
import { MOCK_TICKETS } from '../data/mockData'

export function useTickets(params = {}) {
  const query = new URLSearchParams(params).toString()
  const hook = useApiData(`/tickets${query ? '?' + query : ''}`, MOCK_TICKETS)
  const { mutate } = useApiMutation()

  const createTicket = (data) => mutate('post', '/tickets', data)
  const updateTicket = (id, data) => mutate('put', `/tickets/${id}`, data)

  return { ...hook, createTicket, updateTicket }
}
