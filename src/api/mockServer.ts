import { createServer } from 'miragejs'
import employees from '../data/employees'

export function makeServer() {
  createServer({
    routes() {
      this.namespace = 'api'
      this.get('/employees', () => employees)
    }
  })
}