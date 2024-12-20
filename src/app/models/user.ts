export interface User {
  id: number,
  casId: string,
  name: string,
  email: string,
  role: string,
  createdAt: Date,
  updatedAt: Date,
  groupe?: null
}
