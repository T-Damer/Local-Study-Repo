// ANSWER: Correct immutable state updates for nested objects and arrays

// Why React didn't re-render:
// React uses Object.is() (shallow/referential equality) to compare state.
// When you mutate tasks[0].tags.push() or tasks[0].completed = true,
// the tasks array REFERENCE does not change.
// setTasks(tasks) passes the same reference back → React sees no change → no re-render.
//
// Rule: NEVER mutate state directly. Always produce a new reference.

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

  // ✅ Correct: create a new array and a new object for the modified task
  function addTagToFirstTask() {
    setTasks((prev) =>
      prev.map((task, index) =>
        index === 0
          ? { ...task, tags: [...task.tags, "urgent"] } // new array, new object
          : task
      )
    );
  }

  // ✅ Correct: spread to produce a new object reference
  function completeFirstTask() {
    setTasks((prev) =>
      prev.map((task, index) =>
        index === 0
          ? { ...task, completed: true } // new object reference
          : task
      )
    );
  }

  return (
    <div>
      <button onClick={addTagToFirstTask}>Add Tag</button>
      <button onClick={completeFirstTask}>Complete First</button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title} — {task.completed ? "Done ✓" : "Pending"} — Tags:{" "}
            {task.tags.join(", ")}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Summary of referential equality rules:
// - React compares state with Object.is() — same reference = no update
// - Primitive values (strings, numbers, booleans) compare by value → fine
// - Objects and arrays: you MUST produce a new reference to trigger re-render
// - Spread syntax {...obj} and [...arr] create new references (shallow copy)
// - For deeply nested structures, spread each level that changes:
//   { ...user, address: { ...user.address, city: "New York" } }
// - For complex nested state, consider immer (produces new references immutably)
//   or restructuring state to be flatter
