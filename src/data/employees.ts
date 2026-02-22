const skills = ['React','Node.js','TypeScript','GraphQL','AWS']

export default Array.from({ length: 60 }).map((_, i) => ({
  id: i + 1,
  name: `Employee ${i+1}`,
  email: `user${i}@company.com`,
  department: ['Engineering','Design','HR','Sales'][i%4],
  salary: 50000 + i * 1000,
  joinDate: `2022-01-${(i%28)+1}`,
  isActive: i%2===0,
  skills: [skills[i%5], skills[(i+1)%5]],
  address: { city: ['NY','SF','LA','Austin'][i%4] }
}))