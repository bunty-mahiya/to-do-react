import React, { useState } from 'react'
import './App.css';

const Input = ({settodos,todos,todo,settodo,setedit,edit}) => {
    
    
  return (
    <>
    <div  className="input-wrapper">
        <input type="text" name="" value={todo} id="" onChange={(e)=>{
            settodo(e.target.value.trim().replace(/\s+/g," "))
        }} placeholder="Enter task..."/>
        <button type="button" onClick={()=>{
          if(edit){
            let edittodos=todos.map((ele)=>{
               return ele.id==edit? {...ele,text:todo}:ele;
            })
            settodos(edittodos);
          settodo('')
          setedit(null)
          }else if(todo){ settodos([...todos,{id:Date.now(),text:todo}])
            settodo("") }
           
        }} >
          {
          edit?"Update":"ADD"
        }
        </button> <button onClick={()=>{
           setedit(null)
           settodo("")
           settodos([])
        }} >{
        "RESET"}</button>
    </div>
    </>
  )
}

export default Input