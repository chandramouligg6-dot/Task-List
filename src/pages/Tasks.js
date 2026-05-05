import { useState } from "react";
import useTasks from "../hooks/useTasks";
import TaskInput from "../components/Tasks/TaskInput";
import TaskList from "../components/Tasks/TaskList";

function Tasks() {
  const [task, setTask] = useState("");
  const { tasks, addTask, deleteTask } = useTasks();

  return (
    <div>
      <h2>Tasks Page</h2>

      <TaskInput task={task} setTask={setTask} addTask={() => addTask(task)} />
      <TaskList tasks={tasks} deleteTask={deleteTask} />
    </div>
  );
}

export default Tasks;