import React from "react";
import TaskEmptyState from "./TaskEmptyState";
import TaskCard from "./TaskCard";

const TaskList = ({ filteredTasks }) => {
  let filter = "all";

  if (!filteredTasks || filteredTasks.length === 0) {
    return <TaskEmptyState filter={filter} />;
  }

  return (
    <div className="space-y-3">
      {filteredTasks.map((task, index) => (
        <TaskCard
          key={task._id ?? index} // ?? : Nullish Coalescing Operator. Providing default value if the left value is null or undefined
          task={task}
          index={index}
        />
      ))}
    </div>
  );
};

export default TaskList;
