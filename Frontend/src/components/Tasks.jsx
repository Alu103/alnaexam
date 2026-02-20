import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  const [user, setUser] = useState(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  async function fetchTasks() {
    try {
      const res = await api.get('/api/tasks')
      setTasks(res.data)
    } catch (err) {
      if (err.response?.status === 401) navigate('/login')
      else setError('Could not load tasks')
    }
  }

  async function fetchUser() {
    try {
      const res = await api.get('/api/auth/me')
      setUser(res.data.user)
    } catch (err) {
      if (err.response?.status === 401) navigate('/login')
    }
  }

  useEffect(() => { fetchUser(); fetchTasks() }, [])

  async function handleCreate(e) {
    e.preventDefault()
    try {
      const res = await api.post('/api/tasks', { title, description })
      setTasks(prev => [res.data, ...prev])
      setTitle('')
      setDescription('')
      // after creating a task, navigate to the Register page as requested
      navigate('/register')
    } catch (err) {
      setError(err.response?.data?.error || 'Create failed')
    }
  }

  async function toggleComplete(id, current) {
    try {
      const res = await api.put(`/api/tasks/${id}`, { completed: !current })
      setTasks(prev => prev.map(t => t._id === id ? res.data : t))
    } catch (err) { setError('Update failed') }
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/api/tasks/${id}`)
      setTasks(prev => prev.filter(t => t._id !== id))
    } catch (err) { setError('Delete failed') }
  }

  async function logout() {
    try {
      await api.post('/api/auth/logout')
    } finally {
      navigate('/login')
    }
  }

  return (
    <div className="tasks-container">
      <div className="tasks-header">
        <div>
          <h2>{user ? `Welcome, ${user.name}` : 'Your Tasks'}</h2>
          {user && <p className="meta">{user.email}</p>}
        </div>
        <button onClick={logout}>Logout</button>
      </div>
      <form onSubmit={handleCreate} className="task-form">
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
        <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
        <button type="submit">Add Task</button>
      </form>
      {error && <p className="error">{error}</p>}
      <ul className="task-list">
        {tasks.map(t => (
          <li key={t._id} className={t.completed ? 'completed' : ''}>
            <div>
              <strong>{t.title}</strong>
              <p>{t.description}</p>
            </div>
            <div className="task-actions">
              <button onClick={() => toggleComplete(t._id, t.completed)}>{t.completed ? 'Uncomplete' : 'Complete'}</button>
              <button onClick={() => handleDelete(t._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
