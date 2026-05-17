import { useApiData, useApiMutation } from './useApiData'
import { MOCK_INVOICES } from '../data/mockData'

export function useInvoices(params = {}) {
  const query = new URLSearchParams(params).toString()
  const hook = useApiData(`/invoices${query ? '?' + query : ''}`, MOCK_INVOICES)
  const { mutate, loading: mutating } = useApiMutation()

  const createInvoice = (data) => mutate('post', '/invoices', data)
  const updateInvoice = (id, data) => mutate('put', `/invoices/${id}`, data)

  return { ...hook, mutating, createInvoice, updateInvoice }
}
