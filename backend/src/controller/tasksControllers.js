import Task from "../models/Task.js";

export const getAllTasks = async (req, res) => {
  try {
    // const tasks = await Task.find().sort({ createdAt: -1 }); // find all tasks and sort by createdAt descending
    // const activeCount = await Task.countDocuments({ status: "active" });

    const result = await Task.aggregate([
      {
        // $facet is a branch, can use to run many parallel pipelines and return result at the same time
        $facet: {
          // Run all 3 pipelines below at the same time
          tasks: [{ $sort: { createdAt: -1 } }], // This is a pipeline, only for sorting
          activeCount: [{ $match: { status: "active" } }, { $count: "count" }], // $count for counting, "count" tells MongoDB return an array has the object has key is count
          completeCount: [
            { $match: { status: "complete" } },
            { $count: "count" },
          ],
        },
      },
    ]);

    const tasks = result[0].tasks;
    const activeCount = result[0].activeCount[0]?.count || 0;
    const completeCount = result[0].completeCount[0]?.count || 0;

    res.status(200).json({ tasks, activeCount, completeCount });
  } catch (error) {
    console.error("Error when getting all tasks");
    res.status(500).json({ message: "Error in system" });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title } = req.body; // Get title from request body. But want to read request body, it must go through server.js
    // Read data from request body, destructuring, and assign to variable name title

    const task = new Task({ title }); // create a new document from Model Task
    // { title }: an object is transmitted into Model

    const newTask = await task.save();
    res.status(201).json(newTask);
  } catch (error) {
    console.error("Error when creating task");
    res.status(500).json({ message: "Error in system" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { title, status, completedAt } = req.body;
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id, // Get id from url
      {
        // object that we want to update
        title,
        status,
        completedAt,
      },
      { new: true }, // return value AFTER update
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Nonexistent task" });
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    console.error("Error when updating task");
    res.status(500).json({ message: "Error in system" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Nonexistent task" });
    }

    res.status(200).json(deletedTask);
  } catch (error) {
    console.error("Error when deleting task");
    res.status(500).json({ message: "Error in system" });
  }
};
