import { useApiData, useApiMutation } from './useApiData'
import { MOCK_APPOINTMENTS } from '../data/mockData'

export function useAppointments(params = {}) {
  const query = new URLSearchParams(params).toString()
  const hook = useApiData(`/appointments${query ? '?' + query : ''}`, MOCK_APPOINTMENTS)
  const { mutate, loading: mutating } = useApiMutation()

  const createAppointment = (data) => mutate('post', '/appointments', data)
  const updateAppointment = (id, data) => mutate('put', `/appointments/${id}`, data)
  const deleteAppointment = (id) => mutate('delete', `/appointments/${id}`)

  return { ...hook, mutating, createAppointment, updateAppointment, deleteAppointment }
}
