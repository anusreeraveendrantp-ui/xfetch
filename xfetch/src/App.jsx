import { useState } from 'react'
import './App.css'

const GRADES = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']

const emptyForm = { name: '', age: '', grade: '' }

function App() {
  const [form, setForm] = useState(emptyForm)
  const [students, setStudents] = useState([])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const { name, age, grade } = form
    if (!name.trim() || !age || !grade) return
    setStudents((prev) => [
      ...prev,
      { id: Date.now(), name: name.trim(), age, grade },
    ])
    setForm(emptyForm)
  }

  function handleClear() {
    setForm(emptyForm)
  }

  function handleRemove(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <div className="page">
      <div className="card">
        <h1 className="heading">Student Entry Form</h1>
        <p className="subtitle">Add students and review the list below.</p>

        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter student name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              name="age"
              type="number"
              placeholder="Enter age"
              min="1"
              max="99"
              value={form.age}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="grade">Grade</label>
            <select
              id="grade"
              name="grade"
              value={form.grade}
              onChange={handleChange}
            >
              <option value="" disabled>Select grade</option>
              {GRADES.map((g) => (
                <option key={g} value={g}>Grade {g}</option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">Add Student</button>
            <button type="button" className="btn-secondary" onClick={handleClear}>Clear</button>
          </div>
        </form>
      </div>

      <div className="card student-list-card">
        <h2 className="list-heading">Student List</h2>

        {students.length === 0 ? (
          <p className="empty-state">No students added yet.</p>
        ) : (
          <ul className="student-list">
            {students.map((student) => (
              <li key={student.id} className="student-item">
                <div className="student-info">
                  <span className="student-name">{student.name}</span>
                  <span className="student-meta">Age: {student.age} &nbsp;·&nbsp; Grade: {student.grade}</span>
                </div>
                <button
                  className="btn-remove"
                  onClick={() => handleRemove(student.id)}
                  aria-label={`Remove ${student.name}`}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
