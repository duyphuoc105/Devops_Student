import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function HomePage() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadTasks() {
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}/api/tasks`)
      const result = await response.json()
      setTasks(result.data || [])
      setError('')
    } catch (err) {
      setError('Khong the ket noi backend')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim()) return

    await fetch(`${API_URL}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })

    setTitle('')
    loadTasks()
  }

  async function markDone(id) {
    await fetch(`${API_URL}/api/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'done' }),
    })
    loadTasks()
  }

  return (
    <main>
      <section className="card">
        <h2>Danh sach cong viec</h2>
        <form onSubmit={handleSubmit} className="task-form">
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Nhap cong viec moi"
          />
          <button type="submit">Them task</button>
        </form>
        {loading && <p>Dang tai du lieu...</p>}
        {error && <p className="error">{error}</p>}
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id}>
              <div>
                <strong>{task.title}</strong>
                <span>Trang thai: {task.status}</span>
              </div>
              <button onClick={() => markDone(task.id)}>Danh dau xong</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
