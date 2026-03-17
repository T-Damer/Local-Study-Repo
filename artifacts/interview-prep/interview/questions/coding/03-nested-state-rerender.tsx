// QUESTION: The following component is supposed to track and display a list of tasks.
// When "Add Tag" is clicked, a new tag should be added to the first task.
// When "Complete First" is clicked, the first task should be marked as completed.
//
// Neither button triggers a re-render as expected.
//
// 1. Why does React not re-render after these state updates?
// 2. What is the correct way to update nested state?
// 3. How does referential equality factor into React's re-render decision?

import React, { useState } from "react";

interface Task {
  id: number;
  title: string;
  completed: boolean;
  tags: string[];
}

const initialTasks: Task[] = [
  { id: 1, title: "Build feature X", completed: false, tags: ["frontend"] },
  { id: 2, title: "Write tests", completed: false, tags: ["qa"] },
];

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  function addTagToFirstTask() {
    // BUG: mutating state directly
    tasks[0].tags.push("urgent");
    setTasks(tasks); // same reference!
  }

  function completeFirstTask() {
    // BUG: mutating a nested property directly
    tasks[0].completed = true;
    setTasks(tasks); // same reference!
  }

  return (
    <div>
      <button onClick={addTagToFirstTask}>Add Tag</button>
      <button onClick={completeFirstTask}>Complete First</button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title} — {task.completed ? "Done" : "Pending"} — Tags:{" "}
            {task.tags.join(", ")}
          </li>
        ))}
      </ul>
    </div>
  );
}
