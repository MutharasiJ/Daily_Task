import { useState, useEffect } from 'react'
import { activityTracker } from '../utils/activityTracker'
import type { Activity } from '../utils/activityTracker'

interface Task {
  id: number
  text: string
  date: string
  completed: boolean
}

function ToDoList() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState('')
  const [newDate, setNewDate] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editText, setEditText] = useState('')
  const [editDate, setEditDate] = useState('')
  const [activities, setActivities] = useState<Activity[]>([])
  const [activityStats, setActivityStats] = useState<{ [key: string]: { count: number; totalTime: number } }>({})
  const [showActivities, setShowActivities] = useState(false)

  useEffect(() => {
    loadActivities()
    const interval = setInterval(loadActivities, 2000)
    return () => clearInterval(interval)
  }, [])

  const loadActivities = () => {
    const allActivities = activityTracker.getActivities()
    setActivities(allActivities)
    const stats = activityTracker.getActivityStats()
    setActivityStats(stats)
  }

  const formatDuration = (ms: number): string => {
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)

    if (hours > 0) return `${hours}h ${minutes % 60}m`
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`
    return `${seconds}s`
  }

  const addTask = () => {
    if (newTask.trim() && newDate) {
      setTasks([...tasks, { id: Date.now(), text: newTask, date: newDate, completed: false }])
      setNewTask('')
      setNewDate('')
    }
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleComplete = (id: number) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task))
  }

  const startEdit = (task: Task) => {
    setEditingId(task.id)
    setEditText(task.text)
    setEditDate(task.date)
  }

  const saveEdit = () => {
    setTasks(tasks.map(task => task.id === editingId ? { ...task, text: editText, date: editDate } : task))
    setEditingId(null)
    setEditText('')
    setEditDate('')
  }

  const rescheduleTask = (id: number, newDate: string) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, date: newDate } : task))
  }

  const getActivityIcon = (type: string): string => {
    const icons: { [key: string]: string } = {
      'todo': '✓',
      'game': '🎮',
      'read': '📖',
      'translate': '🔤',
      'test': '🧪',
      'chat': '💬'
    }
    return icons[type] || '📌'
  }

  return (
    <div>
      <h2 className="mb-4 glitter">Daily Task Manager</h2>
      
      {/* Task Input Section */}
      <div className="row mb-4">
        <div className="col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Add a new task"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            style={{ borderColor: '#28a745', borderWidth: '2px' }}
          />
        </div>
        <div className="col-md-4">
          <input
            type="date"
            className="form-control"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            style={{ borderColor: '#28a745', borderWidth: '2px' }}
          />
        </div>
        <div className="col-md-3">
          <button className="btn btn-success w-100" onClick={addTask}>Add Task</button>
        </div>
      </div>

      {/* Activity Stats Section */}
      <div className="row mb-4">
        <div className="col-12">
          <button
            className="btn btn-outline-success w-100 mb-3"
            onClick={() => setShowActivities(!showActivities)}
          >
            {showActivities ? '▼' : '▶'} Live Activity Dashboard
          </button>
          
          {showActivities && (
            <div style={{
              backgroundColor: 'rgba(40, 167, 69, 0.1)',
              padding: '20px',
              borderRadius: '10px',
              border: '2px solid #28a745',
              marginBottom: '20px'
            }}>
              <h5 style={{ color: '#28a745', marginBottom: '15px' }}>📊 Your Activity Stats</h5>
              <div className="row">
                {Object.entries(activityStats).map(([type, stats]) => (
                  <div key={type} className="col-md-6 col-lg-3 mb-3">
                    <div style={{
                      backgroundColor: '#fff',
                      padding: '15px',
                      borderRadius: '8px',
                      border: '1px solid #28a745'
                    }}>
                      <div style={{ fontSize: '1.5rem', marginBottom: '10px' }}>
                        {getActivityIcon(type)}
                      </div>
                      <h6 style={{ textTransform: 'capitalize', color: '#28a745' }}>{type}</h6>
                      <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>
                        <strong>{stats.count}</strong> activities
                      </p>
                      <p style={{ margin: '0', fontSize: '0.9rem', color: '#666' }}>
                        {formatDuration(stats.totalTime)} total
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Activities */}
              {activities.length > 0 && (
                <div style={{ marginTop: '20px' }}>
                  <h6 style={{ color: '#28a745', marginBottom: '10px' }}>📝 Recent Activities</h6>
                  <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    {activities.slice(-10).reverse().map(activity => (
                      <div
                        key={activity.id}
                        style={{
                          backgroundColor: '#fff',
                          padding: '10px',
                          marginBottom: '8px',
                          borderRadius: '5px',
                          borderLeft: '4px solid #28a745',
                          fontSize: '0.9rem'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <strong>{getActivityIcon(activity.type)} {activity.description}</strong>
                            <p style={{ margin: '3px 0 0 0', color: '#666', fontSize: '0.8rem' }}>
                              {new Date(activity.timestamp).toLocaleTimeString()}
                            </p>
                          </div>
                          <div style={{ color: '#28a745', fontWeight: 'bold', textAlign: 'right' }}>
                            {formatDuration(activity.duration)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Tasks List */}
      <div>
        <h5 className="mb-3">📋 Your Tasks</h5>
        <ul className="list-group">
          {tasks.map(task => (
            <li key={task.id} className="list-group-item d-flex justify-content-between align-items-center" style={{
              backgroundColor: task.completed ? 'rgba(40, 167, 69, 0.1)' : '#fff',
              borderColor: '#28a745',
              borderWidth: '1px'
            }}>
              {editingId === task.id ? (
                <div className="d-flex w-100">
                  <input
                    type="text"
                    className="form-control me-2"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <input
                    type="date"
                    className="form-control me-2"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                  />
                  <button className="btn btn-primary me-2" onClick={saveEdit}>Save</button>
                  <button className="btn btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              ) : (
                <>
                  <div>
                    <span style={{ 
                      textDecoration: task.completed ? 'line-through' : 'none',
                      color: task.completed ? '#999' : '#000'
                    }}>
                      {task.text} - <small>{task.date}</small>
                    </span>
                  </div>
                  <div>
                    <button className="btn btn-sm btn-outline-success me-2" onClick={() => toggleComplete(task.id)}>
                      {task.completed ? '↩' : '✓'}
                    </button>
                    <button className="btn btn-sm btn-outline-primary me-2" onClick={() => startEdit(task)}>✎</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => deleteTask(task.id)}>✕</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
        {tasks.length === 0 && (
          <p style={{ textAlign: 'center', color: '#999', marginTop: '20px' }}>No tasks yet. Add one to get started!</p>
        )}
      </div>
    </div>
  )
}

export default ToDoList