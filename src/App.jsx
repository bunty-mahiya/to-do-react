import React, { useState } from 'react'
import Input from './Input'
import List from './List'
import './App.css';

const App = () => {
  const[todos,settodos]=useState([])
  const [todo,settodo]=useState("")
  const[edit,setedit]=useState(null)
 
  
  
  return (
    <div className='app-container'>
      <h1>React To-Do List</h1>
    <Input settodos={settodos} todos={todos} todo={todo} settodo={settodo} setedit={setedit} edit={edit}/>
    <List settodos={settodos} todos={todos} setedit={setedit} settodo={settodo}/>
    </div>
  )
}

export default App