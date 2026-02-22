import { FilterCondition } from '../types/filter'

const getValue = (obj: any, path: string) =>
  path.split('.').reduce((o, k) => (o ? o[k] : undefined), obj)

export function applyFilters(data: any[], filters: FilterCondition[]) {
  return data.filter(record =>
    filters.every(filter => evaluate(record, filter))
  )
}

function evaluate(record: any, filter: FilterCondition) {
  const value = getValue(record, filter.field)
  const v = filter.value

  switch (filter.operator) {
    case 'contains':
      return String(value).toLowerCase().includes(String(v).toLowerCase())
    case 'eq':
      return value === v
    case 'gt':
      return value > v
    case 'lt':
      return value < v
    case 'gte':
      return value >= v
    case 'lte':
      return value <= v
    case 'between':
      return value >= v[0] && value <= v[1]
    case 'in':
      return Array.isArray(value) && value.some((x:any)=>v.includes(x))
    case 'notIn':
      return Array.isArray(value) && !value.some((x:any)=>v.includes(x))
    case 'is':
      return value === v
    case 'isNot':
      return value !== v
    default:
      return true
  }
}