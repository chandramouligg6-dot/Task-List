import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask }) {
  return (
    <ul>
      {tasks.map((t, i) => (
        <TaskItem
          key={i}
          task={t}
          deleteTask={() => deleteTask(i)}
        />
      ))}
    </ul>
  );
}

export default TaskList;