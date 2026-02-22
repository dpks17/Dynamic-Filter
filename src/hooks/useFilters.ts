import { useMemo, useState } from 'react'
import { FilterCondition } from '../types/filter'
import { applyFilters } from '../utils/filterEngine'

export function useFilters<T>(data: T[]) {
  const [filters, setFilters] = useState<FilterCondition[]>([])

  const filteredData = useMemo(() => applyFilters(data, filters), [data, filters])

  return { filters, setFilters, filteredData }
}