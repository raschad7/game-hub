import { useState, useEffect } from "react"
import apiClients, { CanceledError } from "./services/api-clients"

interface User {
  id: number
  name: string
}
function App() {
  const [users, setUsers] = useState<User[]>([])
  const [error, setError] = useState("")
  const [isLoading, setLoading] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    apiClients
      .get<User[]>("https://jsonplaceholder.typicode.com/users", {
        signal: controller.signal,
      })
      .then((res) => {
        setUsers(res.data)
        setLoading(false)
      })
      .catch((err) => {
        if (err instanceof CanceledError) return
        setError(err.message)
        setLoading(false)
      })

    return () => controller.abort()
  }, [])

  const deleteuser = (user: User) => {
    const originalUsers = [...users]
    setUsers(users.filter((u) => u.id !== user.id))
    apiClients
      .delete("https://jsonplaceholder.typicode.com/users/" + user.id)
      .catch((err) => {
        setError(err.message)
        setUsers(originalUsers)
      })
  }

  const addUser = () => {
    const originalUsers = [...users]
    const newUser = { id: 0, name: "Mosh" }
    setUsers([newUser, ...users])

    apiClients
      .post("https://jsonplaceholder.typicode.com/users", newUser)
      .then(({ data: savedUser }) => setUsers([savedUser, ...users]))
      .catch((err) => {
        setError(err.message)
        setUsers(originalUsers)
      })
  }

  const updateUser = (user: User) => {
    const originalUsers = [...users]

    const updatedUser = { ...user, name: user.name + "!" }
    setUsers(users.map((u) => (u.id === user.id ? updatedUser : u)))
    apiClients
      .patch(
        "https://jsonplaceholder.typicode.com/xusers/" + user.id,
        updatedUser,
      )
      .catch((err) => {
        setError(err.message)
        setUsers(originalUsers)
      })
  }
  return (
    <>
      {error && <p className="text-danger">{error}</p>}
      {isLoading && <div className="spinner-border"></div>}
      <ul>
        <button className="btn btn-primary mb-3" onClick={addUser}>
          add
        </button>
        {users.map((user) => (
          <li key={user.id}>
            {user.name}
            {"  "}
            <div>
              <button
                className="btn btn-outline-danger"
                onClick={() => deleteuser(user)}
              >
                delete
              </button>
              <button
                className="btn btn-outline-secondary mx-1"
                onClick={() => updateUser(user)}
              >
                update
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App
