// ListaDeTarefas.jsx
import React from "react";

function ListaDeTarefas({ tarefas }) {
  return (
    <ul>
      {tarefas.map((tarefa, index) => (
        <li key={index}>{tarefa}</li>
      ))}
    </ul>
  );
}

export default ListaDeTarefas;
