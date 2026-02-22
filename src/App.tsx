import FilterBuilder from './components/filters/FilterBuilder'
import DataTable from './components/table/DataTable'
import { useFilters } from './hooks/useFilters'
import employees from './data/employees'
import React from 'react'

export default function App() {
  const { filteredData, setFilters } = useFilters(employees)

  return (
    <div style={{ padding: 24 }}>
      <FilterBuilder onChange={setFilters} />
      <DataTable data={filteredData} />
    </div>
  )
}