// Basic variables
const age: number = 23
const name: string = "bedirhan"
const isActive: boolean = true

// Function
function sum(a: number, b: number): number {
  return a + b
}

sum(2, 3)

// Arrow function
const multiply = (a: number, b: number): number => {
  return a * b
}

// User type
type User = {
  id: number
  name: string
  isAdmin: boolean
}

const user: User = {
  id: 1,
  name: "bedo",
  isAdmin: true
}

// Numbers array + map
const numbers: number[] = [1, 2, 3, 4]

const doubledNumbers: number[] = numbers.map((number: number): number => {
  return number * 2
})

// Users array
const users: User[] = [
  { id: 1, name: "ali", isAdmin: true },
  { id: 2, name: "veli", isAdmin: false },
  { id: 3, name: "ayşe", isAdmin: true }
]

// Filter admins
const adminUsers: User[] = users.filter((user: User) => {
  return user.isAdmin
})

// Get admin names
const adminNames: string[] = adminUsers.map(user => user.name)

console.log("Admin names:", adminNames)

// Product type
type Product = {
  name: string
  price: number
}

function applyDiscount(product: Product, discount: number): number {
  if (discount <= 0) {
    return product.price
  }

  return product.price - discount
}

const product: Product = {
  name: "keyboard",
  price: 100
}

applyDiscount(product, 20)

// Optional field
type UserProfile = {
  name: string
  age?: number
}

const u1: UserProfile = { name: "bedo", age: 23 }
const u2: UserProfile = { name: "ali" }

// Union type
type Status = "active" | "inactive" | "blocked"

function getStatusMessage(status: Status): string {
  if (status === "active") {
    return "User is active"
  }

  if (status === "inactive") {
    return "User is inactive"
  }

  return "User is blocked"
}
