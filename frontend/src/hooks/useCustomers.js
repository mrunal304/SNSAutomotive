import { useApiData, useApiMutation } from './useApiData'
import { MOCK_CUSTOMERS } from '../data/mockData'

export function useCustomers(params = {}) {
  const query = new URLSearchParams(params).toString()
  const hook = useApiData(`/customers${query ? '?' + query : ''}`, MOCK_CUSTOMERS)
  const { mutate, loading: mutating } = useApiMutation()

  const createCustomer = (data) => mutate('post', '/customers', data)
  const updateCustomer = (id, data) => mutate('put', `/customers/${id}`, data)
  const deleteCustomer = (id) => mutate('delete', `/customers/${id}`)

  return { ...hook, mutating, createCustomer, updateCustomer, deleteCustomer }
}
