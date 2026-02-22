import { Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material'

export default function DataTable({ data }: { data: any[] }) {
  if (!data.length) return <div>No results</div>

  const keys = Object.keys(data[0])

  return (
    <Table>
      <TableHead>
        <TableRow>
          {keys.map(k => <TableCell key={k}>{k}</TableCell>)}
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map(row => (
          <TableRow key={row.id}>
            {keys.map(k => (
              <TableCell key={k}>{JSON.stringify(row[k])}</TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}