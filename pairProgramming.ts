type User = {
  id: number
  name: string
  isAdmin: boolean
}

const users: User[] = [
  { id: 1, name: "bedirhan", isAdmin: true },
  { id: 2, name: "ali", isAdmin: false },
  { id: 3, name: "ayşe", isAdmin: true }
]

// Admin olan kullanıcıları filtrele
const adminUsers: User[] = users.filter((user: User) => {
  return user.isAdmin
})

// Admin kullanıcıların isimlerini al
const adminNames: string[] = adminUsers.map((user: User) => {
  return user.name
})

console.log("Admin users:", adminUsers)
console.log("Admin names:", adminNames)

// ID'ye göre kullanıcı bulan fonksiyon
function findUserById(users: User[], id: number): User | undefined {
  return users.find(user => user.id === id)
}

const user = findUserById(users, 2)

if (user) {
  console.log("Found user:", user.name)
} else {
  console.log("User not found")
}
