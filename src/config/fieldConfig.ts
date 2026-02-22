import { FieldDefinition } from '../types/filter'

export const fields: FieldDefinition[] = [
  { key: 'name', label: 'Name', type: 'text' },
  { key: 'email', label: 'Email', type: 'text' },
  { key: 'department', label: 'Department', type: 'single-select', options: ['Engineering','Design','HR','Sales'] },
  { key: 'salary', label: 'Salary', type: 'currency' },
  { key: 'joinDate', label: 'Join Date', type: 'date' },
  { key: 'isActive', label: 'Active', type: 'boolean' },
  { key: 'skills', label: 'Skills', type: 'multi-select', options: ['React','Node.js','TypeScript','GraphQL','AWS'] },
  { key: 'address.city', label: 'City', type: 'text' }
]