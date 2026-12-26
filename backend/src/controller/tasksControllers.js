export const getAllTasks = (request, response) => {
  response.status(200).send("You have 10 todo job");
};

export const createTask = (req, res) => {
  res.status(201).json({ message: "New tasks has been added successfully" });
};

export const updateTask = (req, res) => {
  res.status(200).json({ message: "New tasks has been updated successfully" });
};

export const deleteTask = (req, res) => {
  res.status(200).json({ message: "New tasks has been removed successfully" });
};
