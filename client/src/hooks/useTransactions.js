import { useQuery } from '@tanstack/react-query'
import api from '../api/axios'

export function useTransactions(month) {
  return useQuery({
    queryKey: ['transactions', month],
    queryFn: async () => {
      const { data } = await api.get(`/transactions?month=${month}`)
      return data
    }
  })
}