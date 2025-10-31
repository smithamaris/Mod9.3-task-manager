import TaskFilter from "./TaskFilter";
import TaskItem from "./TaskItem";
import { useState } from "react";


// types/index.ts
export type TaskStatus = "pending" | "in-progress" | "completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: "low" | "medium" | "high";
  dueDate: string;
}

export interface TaskListProps {
  tasks: Task[];
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onDelete: (taskId: string) => void;
}

// 1. Map over the tasks and render a TaskListItem for each task
// 2. Pass the onStatusChange and onDelete to the TaskListItem
// 3. Add the select5 and delete button and use the nStatusChange and onDelete to handle the user interactions
// 4. Implement the filter feature

function TaskList({ tasks, onStatusChange, onDelete }: TaskListProps) {
  // Local filter state
  const [filters, setFilters] = useState<{
    status?: TaskStatus;
    priority?: "low" | "medium" | "high";
  }>({});

  // Filter and sort by dueDate (oldest first)
  const filtered = tasks
    .filter(task =>
      (filters.status ? task.status === filters.status : true) &&
      (filters.priority ? task.priority === filters.priority : true)
    )
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return (
    <div className="w-full max-w-lg mx-auto">
      <TaskFilter onFilterChange={setFilters} />
      {filtered.length === 0 ? (
        <div className="text-gray-400 text-center my-10">No tasks found.</div>
      ) : (
        filtered.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}

export default TaskList;