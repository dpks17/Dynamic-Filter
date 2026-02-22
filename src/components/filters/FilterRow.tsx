import { Button, IconButton, MenuItem, Select, Stack, TextField } from '@mui/material'
import { fields } from '../../config/fieldConfig'
import React from 'react'

export default function FilterRow({ row, onRemove, onChange }: any) {
  const field = fields.find(f => f.key === row.field)

  return (
    <Stack direction="row" spacing={2} alignItems="center">
      <Select
        value={row.field}
        onChange={e => onChange({ ...row, field: e.target.value })}
        displayEmpty
      >
        {fields.map(f => (
          <MenuItem key={f.key} value={f.key}>{f.label}</MenuItem>
        ))}
      </Select>

      <Select
        value={row.operator}
        onChange={e => onChange({ ...row, operator: e.target.value })}
      >
        <MenuItem value="eq">Equals</MenuItem>
        <MenuItem value="contains">Contains</MenuItem>
        <MenuItem value="gt">Greater</MenuItem>
        <MenuItem value="lt">Less</MenuItem>
        <MenuItem value="between">Between</MenuItem>
      </Select>

      <TextField
        value={row.value}
        onChange={e => onChange({ ...row, value: e.target.value })}
      />

      <IconButton onClick={() => onRemove(row.id)}>
        <Button variant="outlined" size="small">Delete</Button>
      </IconButton>
    </Stack>
  )
}