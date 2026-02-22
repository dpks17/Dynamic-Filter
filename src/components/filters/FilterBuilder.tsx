import { useState } from 'react'
import { Button, Stack } from '@mui/material'
import { v4 as uuid } from 'uuid'
import { FilterCondition } from '../../types/filter'
import FilterRow from './FilterRow'
import React from 'react'

export default function FilterBuilder({ onChange }: { onChange: (f: FilterCondition[]) => void }) {
  const [rows, setRows] = useState<FilterCondition[]>([])

  const add = () => setRows(r => [...r, { id: uuid(), field: '', operator: 'eq', value: '' }])
  const remove = (id: string) => setRows(r => r.filter(x => x.id !== id))

  const update = (updated: FilterCondition) => {
    const next = rows.map(r => (r.id === updated.id ? updated : r))
    setRows(next)
    onChange(next)
  }

  return (
    <Stack spacing={2}>
      {rows.map(row => (
        <FilterRow key={row.id} row={row} onRemove={remove} onChange={update} />
      ))}
      <Button variant="contained" onClick={add}>Add Filter</Button>
    </Stack>
  )
}