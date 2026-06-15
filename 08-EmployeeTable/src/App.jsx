import React, { useState } from 'react'

const employees = [
  { id: 1, name: "Riya Sen", dept: "Engineering", salary: 85000, joined: "2021-03-15" },
  { id: 2, name: "Arjun Das", dept: "Marketing", salary: 62000, joined: "2020-07-22" },
  { id: 3, name: "Priya Sharma", dept: "Engineering", salary: 91000, joined: "2019-11-01" },
  { id: 4, name: "Rahul Gupta", dept: "HR", salary: 54000, joined: "2022-01-10" },
  { id: 5, name: "Sneha Roy", dept: "Engineering", salary: 78000, joined: "2021-08-30" },
  { id: 6, name: "Amit Kumar", dept: "Marketing", salary: 67000, joined: "2020-05-14" },
  { id: 7, name: "Neha Patel", dept: "HR", salary: 58000, joined: "2023-02-28" },
  { id: 8, name: "Vikram Singh", dept: "Engineering", salary: 95000, joined: "2018-09-05" },
]

const formatSalary = (salary) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(salary)

const App = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDept, setSelectedDept] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' })

  const displayData = employees
    .filter((emp) => emp.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((emp) => selectedDept === '' || selectedDept === emp.dept)
    .sort((a, b) => {
      const valA = a[sortConfig.key]
      const valB = b[sortConfig.key]
      const result = typeof valA === 'number' ? valA - valB : valA.localeCompare(valB)
      return sortConfig.direction === 'asc' ? result : -result
    })

  const handleSort = (column) => {
    setSortConfig((prev) =>
      prev.key === column
        ? { key: column, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { key: column, direction: 'asc' }
    )
  }

  const getSortArrow = (column) => {
    if (sortConfig.key !== column) return ''
    return sortConfig.direction === 'asc' ? ' ▲' : ' ▼'
  }

  return (
    <div className="app-shell">
      <div className="employee-card">
        <div className="toolbar">
          <input
            type="text"
            className="search-input"
            placeholder="Search employee name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            name="Department"
            id="dept"
            className="dept-select"
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
          >
            <option value="">All Department</option>
            <option value="Engineering">Engineering</option>
            <option value="Marketing">Marketing</option>
            <option value="HR">HR</option>
          </select>
        </div>

        <div className="table-summary">
          <div>
            <p className="eyebrow">Employee Directory</p>
            <h1>Team overview</h1>
          </div>
          <p>Showing {displayData.length} of {employees.length} employees</p>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th onClick={() => handleSort('name')}>Name{getSortArrow('name')}</th>
                <th onClick={() => handleSort('dept')}>Department{getSortArrow('dept')}</th>
                <th onClick={() => handleSort('salary')}>Salary{getSortArrow('salary')}</th>
                <th onClick={() => handleSort('joined')}>Joined{getSortArrow('joined')}</th>
              </tr>
            </thead>

            <tbody>
              {displayData.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.dept}</td>
                  <td className="salary-cell">{formatSalary(emp.salary)}</td>
                  <td>{emp.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default App
