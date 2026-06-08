import React, { useState } from 'react'

function useLocalStorage(key, initialValue) {
  const data = localStorage.getItem(key)
  const initial = data ? JSON.parse(data) : initialValue

  const [value, setValue] = useState(initial)

  function setStoredValue(newValue) {
    localStorage.setItem(key, JSON.stringify(newValue))
    setValue(newValue)
  }
  return [value, setStoredValue]
}

const App = () => {

  const [tasks, setTasks] = useLocalStorage("tasks", [])
  const [todoInput, setTodoInput] = useState('')
  const [inProgressInput, setInProgressInput] = useState('')
  const [doneInput, setDoneInput] = useState('')

  function addTask(title, status) {
    setTasks([...tasks, { id: Date.now(), title: title, status: status }])
  }

  function moveTask(id) {
    const next = { "todo": "inProgress", "inProgress": "done", "done": "done" }

    const status = tasks.map((task) => task.id === id ? { ...task, status: next[task.status] } : task)

    setTasks(status)
  }



  return (
    <div>
      <div>

        <div>
          <h2>Todo</h2>
          {tasks.filter(task => task.status === "todo").map((task) => {
            return <div key={task.id} onClick={()=>moveTask(task.id)} style={{cursor:'pointer'}}> 
            {task.title}
            </div>})}
            
              <input type="text" name="todo" id="todo" value={todoInput} onChange={(e)=>{
                setTodoInput(e.target.value)
              }} />
              <button onClick={()=>{addTask(todoInput,"todo")
                setTodoInput('')
              }}>Add task</button>           
        </div>
        <div>
          <h2>InProgress</h2>
          {tasks.filter(task => task.status === "inProgress").map((task) => {
            return <div key={task.id} onClick={()=>moveTask(task.id)}> 
            {task.title}
            </div>})}
            
              <input type="text" name="inProgress" id="inProgress" value={inProgressInput} onChange={(e)=>{
                setInProgressInput(e.target.value)
              }} />
              <button onClick={()=>{addTask(inProgressInput,"inProgress")
                setInProgressInput('')}
              }>Add task</button>            
        </div>
        <div>
          <h2>Done</h2>
          {tasks.filter(task => task.status === "done").map((task) => {
            return <div key={task.id} onClick={()=>moveTask(task.id)}> 
            {task.title}
            </div>})}
            
              <input type="text" name="done" id="done" value={doneInput} onChange={(e)=>{
                setDoneInput(e.target.value)
              }} />
              <button onClick={()=>{addTask(doneInput,"done")
                setDoneInput('')
              }}>Add task</button>
            
          
        </div>

      </div>
    </div>
  )
}

export default App
