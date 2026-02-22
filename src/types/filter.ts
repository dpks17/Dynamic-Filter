export type FieldType =
  | 'text'
  | 'number'
  | 'date'
  | 'currency'
  | 'single-select'
  | 'multi-select'
  | 'boolean'

export interface FieldDefinition {
  key: string
  label: string
  type: FieldType
  options?: string[]
}

export type Operator =
  | 'eq'
  | 'contains'
  | 'startsWith'
  | 'endsWith'
  | 'gt'
  | 'lt'
  | 'gte'
  | 'lte'
  | 'between'
  | 'in'
  | 'notIn'
  | 'is'
  | 'isNot'

export interface FilterCondition {
  id: string
  field: string
  operator: Operator
  value: any
}