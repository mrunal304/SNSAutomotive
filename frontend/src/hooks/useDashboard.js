import { useApiData } from './useApiData'
import { MOCK_DASHBOARD_STATS, MOCK_BALANCE_ACCOUNTS, MOCK_RECENT_JOBS, MOCK_TODAY_APPOINTMENTS } from '../data/mockData'

export function useDashboard() {
  const stats = useApiData('/dashboard/stats', MOCK_DASHBOARD_STATS)
  const balanceAccounts = useApiData('/dashboard/balance-accounts', MOCK_BALANCE_ACCOUNTS)
  const recentJobs = useApiData('/dashboard/recent-jobs', MOCK_RECENT_JOBS)
  const todayAppointments = useApiData('/dashboard/today-appointments', MOCK_TODAY_APPOINTMENTS)
  return { stats, balanceAccounts, recentJobs, todayAppointments }
}
