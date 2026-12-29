import React from "react";
import { Card } from "./ui/card";
import { Circle } from "lucide-react";

const TaskEmptyState = ({ filter }) => {
  return (
    <Card className="p-8 text-center border-0 bg-gradient-card shadow-custom-md">
      <div className="space-y-3">
        <Circle className="size-12 mx-auto text-muted-foreground" />
        <div>
          <h3 className="font-medium text-foreground">
            {filter === "active"
              ? "There is not any active task"
              : filter === "complete"
                ? "There is not any completed task"
                : "Oops! It's a little empty here 🥺"}
          </h3>

          <p className="text-sm text-muted-foreground">
            {filter === "all"
              ? "Add your first task and let's get things done!"
              : `Switch to "All" to see tasks ${filter === "active" ? "Completed" : "Active"}`}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default TaskEmptyState;
