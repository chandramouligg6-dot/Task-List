function TaskItem({ task, deleteTask }) {
  return (
    <li>
      {task}
      <button onClick={deleteTask}>Delete</button>
    </li>
  );
}

export default TaskItem;