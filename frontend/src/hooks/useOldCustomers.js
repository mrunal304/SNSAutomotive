import { useApiData } from './useApiData'
import { MOCK_OLD_CUSTOMERS } from '../data/mockData'

export function useOldCustomers() {
  return useApiData('/customers/old', MOCK_OLD_CUSTOMERS)
}
