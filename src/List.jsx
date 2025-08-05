import React from "react";
import "./App.css";
const List = ({ todos, settodos, setedit, settodo }) => {
  return (
    <>
      <ul className="todo-list">
        {todos.map((eve) => {
          return (
            <li className="todo-item fade-in" key={eve.id}>
              <span>{eve.text}</span>
              <div className="actions">
                <button
                  onClick={() => {
                    let filterTodo = todos.filter((todo) => {
                      return todo.id != eve.id;
                    });
                    settodos(filterTodo);
                  }}
                >
                  {" "}
                  delete
                </button>{" "}
                <button
                  onClick={() => {
                    settodo(eve.text);
                    setedit(eve.id);
                  }}
                >
                  edit
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default List;
