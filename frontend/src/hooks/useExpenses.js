import { useApiData, useApiMutation } from './useApiData'
import { MOCK_EXPENSES } from '../data/mockData'

export function useExpenses(params = {}) {
  const query = new URLSearchParams(params).toString()
  const hook = useApiData(`/expenses${query ? '?' + query : ''}`, MOCK_EXPENSES)
  const { mutate, loading: mutating } = useApiMutation()

  const createExpense = (data) => mutate('post', '/expenses', data)

  return { ...hook, mutating, createExpense }
}
