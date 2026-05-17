import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'

/**
 * Base hook for API-driven data fetching.
 *
 * Pattern:
 *   const { data, loading, error, refetch } = useApiData('/customers', MOCK_CUSTOMERS)
 *
 * - Calls GET /api{endpoint}
 * - On success: renders real API / DB data
 * - On failure: falls back to provided mock data so the UI never breaks
 * - When MySQL is wired to FastAPI, only the backend changes — this hook and
 *   every page using it remain completely unchanged.
 */
export function useApiData(endpoint, fallbackData = [], options = {}) {
  const { transform } = options
  const [data, setData] = useState(fallbackData)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await axios.get(`/api${endpoint}`)
      const result = transform ? transform(res.data) : res.data
      setData(result)
    } catch (err) {
      console.warn(`[API] ${endpoint} unavailable — using fallback data.`, err.message)
      setError(err.message)
      setData(fallbackData)
    } finally {
      setLoading(false)
    }
  }, [endpoint]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { fetchData() }, [fetchData])

  return { data, loading, error, refetch: fetchData }
}

/**
 * Hook for mutation operations (POST / PUT / DELETE).
 * Returns { mutate, loading, error } — call mutate(method, url, payload).
 */
export function useApiMutation() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const mutate = useCallback(async (method, endpoint, payload = null) => {
    setLoading(true)
    setError(null)
    try {
      const res = await axios({ method, url: `/api${endpoint}`, data: payload })
      return { success: true, data: res.data }
    } catch (err) {
      const msg = err.response?.data?.detail || err.message
      setError(msg)
      return { success: false, error: msg }
    } finally {
      setLoading(false)
    }
  }, [])

  return { mutate, loading, error }
}
