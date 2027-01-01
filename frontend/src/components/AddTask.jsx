import React, { useState } from "react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

const AddTask = ({ handleNewTaskAdded }) => {
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const addTask = async () => {
    if (newTaskTitle.trim()) {
      try {
        await axios.post("http://localhost:5001/api/tasks", {
          title: newTaskTitle,
        });
        toast.success(`Task ${newTaskTitle} is added.`);
        handleNewTaskAdded(); // Tell father component that a new task was added, so that father will know what to do next
      } catch (error) {
        console.error("Error when adding a new tasks.", error);
        toast.error("Error when adding a new tasks.");
      }

      setNewTaskTitle("");
    } else {
      toast.error("You should enter title of tasks");
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      addTask();
    }
  };

  return (
    <Card className="p-6 border-0 bg-gradient-card shadow-custom-lg">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          type="text"
          placeholder="Need to do ?"
          className="h-12 text-base bg-slate-50 sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-primary/20"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          onKeyPress={handleKeyPress} // Enter to add a new task
        />

        <Button
          variant="gradient"
          size="xl"
          className="px-6 "
          onClick={addTask}
        >
          <Plus className="size-5" />
          Add
        </Button>
      </div>
    </Card>
  );
};

export default AddTask;
